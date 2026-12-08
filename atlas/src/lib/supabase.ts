import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '') || '';
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
export const HAS_SUPABASE_CLIENT = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

let client: SupabaseClient | null = null;

/** Singleton browser Supabase client with persistent auth session. */
export function getSupabaseClient(): SupabaseClient | null {
  if (!HAS_SUPABASE_CLIENT || typeof window === 'undefined') return null;
  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }
  return client;
}

export interface PendingOps {
  upserts: Record<string, number>;
  deletes: string[];
}

/**
 * Flushes pending task_progress mutations using fetch keepalive so closing a tab
 * or laptop right after clicking Done still completes the request.
 */
export function flushProgressKeepalive(accessToken: string, userId: string, ops: PendingOps): void {
  if (!HAS_SUPABASE_CLIENT || !accessToken || !userId) return;
  const headers: Record<string, string> = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  };
  const upsertEntries = Object.entries(ops.upserts);
  if (upsertEntries.length > 0) {
    const nowIso = new Date().toISOString();
    const rows = upsertEntries.map(([task_key, status]) => ({
      user_id: userId,
      task_key,
      status,
      updated_at: nowIso,
    }));
    fetch(`${SUPABASE_URL}/rest/v1/task_progress?on_conflict=user_id,task_key`, {
      method: 'POST',
      headers: { ...headers, Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify(rows),
      keepalive: true,
    }).catch(() => {});
  }
  for (const key of ops.deletes) {
    fetch(
      `${SUPABASE_URL}/rest/v1/task_progress?user_id=eq.${encodeURIComponent(userId)}&task_key=eq.${encodeURIComponent(key)}`,
      {
        method: 'DELETE',
        headers,
        keepalive: true,
      },
    ).catch(() => {});
  }
}
