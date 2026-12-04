import { NextResponse } from 'next/server';
import { TOOL_SCHEMAS, buildInstructions } from '@/lib/agent';

export const dynamic = 'force-dynamic';

/**
 * Mints a short-lived client secret for the OpenAI Realtime API (WebRTC).
 * Your real OPENAI_API_KEY never leaves the server.
 * Docs: https://platform.openai.com/docs/guides/realtime-webrtc
 */
export async function POST(req: Request) {
  const key = process.env.OPENAI_API_KEY;
  if (!key || key.startsWith('sk-...')) return NextResponse.json({ error: 'OPENAI_API_KEY is missing. Add it to .env.local and restart the dev server.' }, { status: 500 });
  const { context, lang } = await req.json().catch(() => ({}));
  const res = await fetch('https://api.openai.com/v1/realtime/client_secrets', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      session: {
        type: 'realtime',
        model: process.env.OPENAI_REALTIME_MODEL || 'gpt-realtime',
        instructions: buildInstructions(context ?? {}, lang ?? 'en'),
        audio: {
          input: { transcription: { model: 'gpt-4o-mini-transcribe' } },
          output: { voice: process.env.OPENAI_REALTIME_VOICE || 'marin' },
        },
        tools: TOOL_SCHEMAS,
        tool_choice: 'auto',
      },
    }),
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) return NextResponse.json({ error: j?.error?.message || `OpenAI returned ${res.status}` }, { status: res.status });
  return NextResponse.json({ value: j.value });
}
