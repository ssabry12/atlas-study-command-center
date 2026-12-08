import type { Ev, Progress } from './logic';
import { flushProgressKeepalive, getSupabaseClient, type PendingOps } from './supabase';

const PROGRESS_KEY = 'atlas_progress_v1';
const EVENTS_KEY = 'atlas_events_v1';
const PENDING_PREFIX = 'atlas_pending_ops_v1:';
const CACHE_PROGRESS_PREFIX = 'atlas_cloud_progress_v1:';
const CACHE_EVENTS_PREFIX = 'atlas_cloud_events_v1:';

export const emptyPending = (): PendingOps => ({ upserts: {}, deletes: [] });

export function hasPendingOps(ops: PendingOps): boolean {
  return Object.keys(ops.upserts).length > 0 || ops.deletes.length > 0;
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadLocalCache(userId?: string): { progress: Progress | null; events: Ev[] } {
  const pKey = userId ? `${CACHE_PROGRESS_PREFIX}${userId}` : PROGRESS_KEY;
  const eKey = userId ? `${CACHE_EVENTS_PREFIX}${userId}` : EVENTS_KEY;
  const p = readJson<unknown>(pKey, null);
  const e = readJson<unknown>(eKey, []);
  return {
    progress: p && typeof p === 'object' && !Array.isArray(p) ? (p as Progress) : null,
    events: Array.isArray(e) ? (e as Ev[]) : [],
  };
}

export function saveLocalProgress(progress: Progress, userId?: string): void {
  writeJson(userId ? `${CACHE_PROGRESS_PREFIX}${userId}` : PROGRESS_KEY, progress);
}

export function saveLocalEvents(events: Ev[], userId?: string): void {
  writeJson(userId ? `${CACHE_EVENTS_PREFIX}${userId}` : EVENTS_KEY, events);
}

export function loadPendingOps(userId: string): PendingOps {
  const raw = readJson<Partial<PendingOps>>(`${PENDING_PREFIX}${userId}`, {});
  return {
    upserts: raw.upserts && typeof raw.upserts === 'object' ? raw.upserts : {},
    deletes: Array.isArray(raw.deletes) ? raw.deletes : [],
  };
}

export function savePendingOps(userId: string, ops: PendingOps): void {
  if (typeof window === 'undefined') return;
  try {
    if (!hasPendingOps(ops)) localStorage.removeItem(`${PENDING_PREFIX}${userId}`);
    else localStorage.setItem(`${PENDING_PREFIX}${userId}`, JSON.stringify(ops));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Computes minimal key-level changes between two Progress maps.
 * Keys in `seed` that are removed get stored as 0 so SEED never revives them.
 */
export function diffProgress(prev: Progress, next: Progress, seed: Progress): PendingOps {
  const upserts: Record<string, number> = {};
  const deletes: string[] = [];
  for (const [k, v] of Object.entries(next)) {
    if ((v === 0 || v === 1 || v === 2) && prev[k] !== v) {
      upserts[k] = v;
    }
  }
  for (const k of Object.keys(prev)) {
    if (!(k in next)) {
      if (k in seed) upserts[k] = 0;
      else deletes.push(k);
    }
  }
  return { upserts, deletes };
}

export function mergePendingOps(base: PendingOps, delta: PendingOps): PendingOps {
  const upserts = { ...base.upserts };
  const deleteSet = new Set(base.deletes);
  for (const [k, v] of Object.entries(delta.upserts)) {
    upserts[k] = v;
    deleteSet.delete(k);
  }
  for (const k of delta.deletes) {
    delete upserts[k];
    deleteSet.add(k);
  }
  return { upserts, deletes: [...deleteSet] };
}

export function applyPendingOps(base: Progress, ops: PendingOps): Progress {
  if (!hasPendingOps(ops)) return base;
  const out = { ...base };
  for (const [k, v] of Object.entries(ops.upserts)) out[k] = v;
  for (const k of ops.deletes) delete out[k];
  return out;
}

/**
 * Removes only the exact mutations that were in `flushed` and were not superseded
 * by newer local edits made while the network request was in flight.
 */
export function subtractFlushedOps(current: PendingOps, flushed: PendingOps): PendingOps {
  const upserts = { ...current.upserts };
  for (const [k, v] of Object.entries(flushed.upserts)) {
    if (upserts[k] === v) delete upserts[k];
  }
  const flushedDel = new Set(flushed.deletes);
  const deletes = current.deletes.filter(k => !flushedDel.has(k));
  return { upserts, deletes };
}

export async function fetchCloudState(userId: string, seed: Progress): Promise<{ progress: Progress; events: Ev[]; wasEmpty: boolean }> {
  const sb = getSupabaseClient();
  if (!sb) throw new Error('Supabase client is not configured');

  const [progRes, evRes] = await Promise.all([
    sb.from('task_progress').select('task_key, status').eq('user_id', userId),
    sb.from('events').select('id, title, date, time, minutes, track, note').eq('user_id', userId).order('date', { ascending: true }).order('time', { ascending: true }),
  ]);
  if (progRes.error) throw new Error(progRes.error.message);
  if (evRes.error) throw new Error(evRes.error.message);

  const rows = progRes.data || [];
  const remoteMap: Progress = {};
  for (const r of rows) {
    if (r.status === 0 || r.status === 1 || r.status === 2) {
      remoteMap[r.task_key] = r.status;
    }
  }

  return {
    progress: { ...seed, ...remoteMap },
    events: (evRes.data || []) as Ev[],
    wasEmpty: rows.length === 0,
  };
}

export async function flushCloudOps(userId: string, ops: PendingOps): Promise<void> {
  const sb = getSupabaseClient();
  if (!sb || !hasPendingOps(ops)) return;

  const upsertEntries = Object.entries(ops.upserts);
  if (upsertEntries.length > 0) {
    const nowIso = new Date().toISOString();
    const rows = upsertEntries.map(([task_key, status]) => ({
      user_id: userId,
      task_key,
      status,
      updated_at: nowIso,
    }));
    const { error } = await sb.from('task_progress').upsert(rows, { onConflict: 'user_id,task_key' });
    if (error) throw new Error(error.message);
  }

  if (ops.deletes.length > 0) {
    const { error } = await sb.from('task_progress').delete().eq('user_id', userId).in('task_key', ops.deletes);
    if (error) throw new Error(error.message);
  }
}

export async function createCloudEvent(userId: string, e: Omit<Ev, 'id'>): Promise<Ev> {
  const sb = getSupabaseClient();
  if (!sb) throw new Error('Supabase client is not configured');
  const { data, error } = await sb
    .from('events')
    .insert({ ...e, user_id: userId, note: e.note || '' })
    .select('id, title, date, time, minutes, track, note')
    .single();
  if (error) throw new Error(error.message);
  return data as Ev;
}

export async function updateCloudEvent(userId: string, id: string, patch: Partial<Ev>): Promise<Ev> {
  const sb = getSupabaseClient();
  if (!sb) throw new Error('Supabase client is not configured');
  const { data, error } = await sb
    .from('events')
    .update(patch)
    .eq('id', id)
    .eq('user_id', userId)
    .select('id, title, date, time, minutes, track, note')
    .single();
  if (error) throw new Error(error.message);
  return data as Ev;
}

export async function deleteCloudEvent(userId: string, id: string): Promise<void> {
  const sb = getSupabaseClient();
  if (!sb) throw new Error('Supabase client is not configured');
  const { error } = await sb.from('events').delete().eq('id', id).eq('user_id', userId);
  if (error) throw new Error(error.message);
}

export function keepaliveFlush(accessToken: string | null, userId: string | null): void {
  if (!accessToken || !userId) return;
  const ops = loadPendingOps(userId);
  if (!hasPendingOps(ops)) return;
  flushProgressKeepalive(accessToken, userId, ops);
}
