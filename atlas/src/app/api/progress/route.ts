import { NextResponse } from 'next/server';
import { getProgress, setProgress, storageName } from '@/lib/db';

export const dynamic = 'force-dynamic';
export async function GET() {
  try { return NextResponse.json({ progress: await getProgress(), storage: storageName() }); }
  catch (e: any) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
export async function PUT(req: Request) {
  try {
    const b = await req.json();
    const p: Record<string, number> = {};
    for (const [k, v] of Object.entries(b.progress ?? {})) if (v === 0 || v === 1 || v === 2) p[k] = v as number;
    await setProgress(p);
    return NextResponse.json({ ok: true });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
