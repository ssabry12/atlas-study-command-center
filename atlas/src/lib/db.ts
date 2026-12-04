import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import type { Ev, Progress } from './logic';

/**
 * Storage layer. Works out of the box with a local JSON file (.data/db.json).
 * Set SUPABASE_URL + SUPABASE_SERVICE_KEY to switch to Supabase (see supabase/schema.sql).
 */
const SB_URL = process.env.SUPABASE_URL?.replace(/\/$/, '');
const SB_KEY = process.env.SUPABASE_SERVICE_KEY;
const useSupabase = !!(SB_URL && SB_KEY);

async function sb(pathAndQuery: string, init: RequestInit = {}) {
  const res = await fetch(`${SB_URL}/rest/v1/${pathAndQuery}`, {
    ...init,
    cache: 'no-store',
    headers: { apikey: SB_KEY!, Authorization: `Bearer ${SB_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=representation', ...(init.headers || {}) },
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

// ---------- local file ----------
const FILE = path.join(process.cwd(), '.data', 'db.json');
interface FileDb { events: Ev[]; progress: Progress | null }
async function readFile(): Promise<FileDb> {
  try { return JSON.parse(await fs.readFile(FILE, 'utf8')); } catch { return { events: [], progress: null }; }
}
async function writeFile(d: FileDb) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(d, null, 2));
}

// ---------- public API ----------
export const storageName = () => (useSupabase ? 'supabase' : 'file');

export async function listEvents(): Promise<Ev[]> {
  if (useSupabase) return sb('events?select=*&order=date.asc,time.asc');
  return (await readFile()).events;
}
export async function createEvent(e: Omit<Ev, 'id'>): Promise<Ev> {
  if (useSupabase) return (await sb('events', { method: 'POST', body: JSON.stringify(e) }))[0];
  const d = await readFile(); const ev = { ...e, id: randomUUID() }; d.events.push(ev); await writeFile(d); return ev;
}
export async function updateEvent(id: string, patch: Partial<Ev>): Promise<Ev | null> {
  if (useSupabase) return (await sb(`events?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(patch) }))[0] ?? null;
  const d = await readFile(); const i = d.events.findIndex(x => x.id === id); if (i < 0) return null;
  d.events[i] = { ...d.events[i], ...patch, id }; await writeFile(d); return d.events[i];
}
export async function deleteEvent(id: string): Promise<boolean> {
  if (useSupabase) { await sb(`events?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' }); return true; }
  const d = await readFile(); const n = d.events.length; d.events = d.events.filter(x => x.id !== id); await writeFile(d); return d.events.length < n;
}
export async function getProgress(): Promise<Progress | null> {
  if (useSupabase) { const r = await sb('progress?id=eq.main&select=data'); return r?.[0]?.data ?? null; }
  return (await readFile()).progress;
}
export async function setProgress(p: Progress) {
  if (useSupabase) { await sb('progress?on_conflict=id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ id: 'main', data: p, updated_at: new Date().toISOString() }) }); return; }
  const d = await readFile(); d.progress = p; await writeFile(d);
}
