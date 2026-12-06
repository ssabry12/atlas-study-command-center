import { NextResponse } from 'next/server';
import { createEvent, deleteEvent, listEvents, updateEvent } from '@/lib/db';

export const dynamic = 'force-dynamic';
const DATE = /^\d{4}-\d{2}-\d{2}$/, TIME = /^\d{2}:\d{2}$/;
const clean = (b: any) => ({
  title: String(b.title ?? '').trim().slice(0, 120),
  date: String(b.date ?? ''),
  time: b.time && TIME.test(b.time) ? b.time : '',
  minutes: Math.max(0, Math.min(1440, Number(b.minutes) || 0)),
  track: String(b.track ?? ''),
  note: String(b.note ?? '').trim().slice(0, 500),
});
const fail = (m: string, s = 400) => NextResponse.json({ error: m }, { status: s });

export async function GET() {
  try { return NextResponse.json(await listEvents()); } catch (e: any) { return fail(e.message, 500); }
}
export async function POST(req: Request) {
  try {
    const e = clean(await req.json());
    if (!e.title || !DATE.test(e.date)) return fail('title and date (YYYY-MM-DD) are required');
    return NextResponse.json(await createEvent(e));
  } catch (e: any) { return fail(e.message, 500); }
}
export async function PATCH(req: Request) {
  try {
    const id = new URL(req.url).searchParams.get('id'); if (!id) return fail('id required');
    const b = await req.json(), patch: any = {};
    if (b.title !== undefined) patch.title = String(b.title).trim().slice(0, 120);
    if (b.date !== undefined) { if (!DATE.test(b.date)) return fail('bad date'); patch.date = b.date; }
    if (b.time !== undefined) patch.time = TIME.test(b.time) ? b.time : '';
    if (b.minutes !== undefined) patch.minutes = Math.max(0, Math.min(1440, Number(b.minutes) || 0));
    if (b.track !== undefined) patch.track = String(b.track);
    if (b.note !== undefined) patch.note = String(b.note).trim().slice(0, 500);
    const r = await updateEvent(id, patch);
    return r ? NextResponse.json(r) : fail('not found', 404);
  } catch (e: any) { return fail(e.message, 500); }
}
export async function DELETE(req: Request) {
  try {
    const id = new URL(req.url).searchParams.get('id'); if (!id) return fail('id required');
    return NextResponse.json({ ok: await deleteEvent(id) });
  } catch (e: any) { return fail(e.message, 500); }
}
