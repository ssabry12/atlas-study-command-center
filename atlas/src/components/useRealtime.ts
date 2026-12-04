'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

export type VoiceState = 'off' | 'connecting' | 'idle' | 'listening' | 'thinking' | 'speaking';
interface Opts {
  getContext: () => unknown;
  lang: string;
  runTool: (name: string, args: any) => Promise<any>;
  onToolNote: (text: string) => void;
}

/** OpenAI Realtime over WebRTC: mic → model → voice, with function calling wired to the app. */
export function useRealtime({ getContext, lang, runTool, onToolNote }: Opts) {
  const [state, setState] = useState<VoiceState>('off');
  const [error, setError] = useState('');
  const [userText, setUserText] = useState('');
  const [botText, setBotText] = useState('');
  const [muted, setMutedState] = useState(false);
  const [needsSound, setNeedsSound] = useState(false);
  const pc = useRef<RTCPeerConnection | null>(null);
  const dc = useRef<RTCDataChannel | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const botBuf = useRef('');
  const optsRef = useRef({ runTool, onToolNote });
  optsRef.current = { runTool, onToolNote };

  const send = (o: unknown) => { if (dc.current?.readyState === 'open') dc.current.send(JSON.stringify(o)); };

  const handle = useCallback(async (raw: string) => {
    let e: any; try { e = JSON.parse(raw); } catch { return; }
    switch (e.type) {
      case 'input_audio_buffer.speech_started': setState('listening'); setUserText(''); break;
      case 'input_audio_buffer.speech_stopped': setState('thinking'); break;
      case 'conversation.item.input_audio_transcription.completed': setUserText(e.transcript || ''); break;
      case 'response.created': botBuf.current = ''; setBotText(''); setState(s => (s === 'speaking' ? s : 'thinking')); break;
      case 'response.output_audio_transcript.delta':
      case 'response.audio_transcript.delta': botBuf.current += e.delta || ''; setBotText(botBuf.current); break;
      case 'response.output_audio_transcript.done':
      case 'response.audio_transcript.done': if (e.transcript) { botBuf.current = e.transcript; setBotText(e.transcript); } break;
      case 'output_audio_buffer.started': setState('speaking'); audio.current?.play().then(() => setNeedsSound(false)).catch(() => setNeedsSound(true)); break;
      case 'output_audio_buffer.stopped': setState('idle'); break;
      case 'error': setError(e.error?.message || 'Realtime error'); setState('idle'); break;
      case 'response.done': {
        const calls = (e.response?.output || []).filter((o: any) => o.type === 'function_call');
        if (!calls.length) { setState(s => (s === 'speaking' ? s : 'idle')); break; }
        for (const c of calls) {
          let out: any;
          try { out = await optsRef.current.runTool(c.name, JSON.parse(c.arguments || '{}')); }
          catch (err: any) { out = { ok: false, error: err?.message || 'tool failed' }; }
          if (out?.note) optsRef.current.onToolNote(out.note);
          send({ type: 'conversation.item.create', item: { type: 'function_call_output', call_id: c.call_id, output: JSON.stringify(out) } });
        }
        send({ type: 'response.create' });
        break;
      }
    }
  }, []);

  const disconnect = useCallback(() => {
    try { dc.current?.close(); } catch {}
    try { pc.current?.close(); } catch {}
    stream.current?.getTracks().forEach(t => t.stop());
    if (audio.current) audio.current.srcObject = null;
    pc.current = null; dc.current = null; stream.current = null;
    setState('off'); setMutedState(false);
  }, []);

  const connect = useCallback(async (opening?: string) => {
    if (pc.current) return;
    setError(''); setUserText(''); setBotText(''); setState('connecting');
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('Microphone access needs https or localhost.');
      const tokRes = await fetch('/api/realtime/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ context: getContext(), lang }) });
      const tok = await tokRes.json();
      if (!tokRes.ok) throw new Error(tok.error || 'Could not start a session');

      const conn = new RTCPeerConnection(); pc.current = conn;
      if (!audio.current) { const a = document.createElement('audio'); a.autoplay = true; a.setAttribute('playsinline', ''); a.style.display = 'none'; document.body.appendChild(a); audio.current = a; }
      conn.ontrack = ev => {
        const a = audio.current!; a.srcObject = ev.streams[0]; a.muted = false; a.volume = 1;
        a.play().then(() => setNeedsSound(false)).catch(() => setNeedsSound(true));
      };
      conn.onconnectionstatechange = () => { if (['failed', 'closed', 'disconnected'].includes(conn.connectionState)) disconnect(); };

      stream.current = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      stream.current.getTracks().forEach(t => conn.addTrack(t, stream.current!));

      const ch = conn.createDataChannel('oai-events'); dc.current = ch;
      ch.onmessage = m => handle(m.data);
      ch.onopen = () => {
        setState('idle');
        if (opening) { send({ type: 'conversation.item.create', item: { type: 'message', role: 'user', content: [{ type: 'input_text', text: opening }] } }); send({ type: 'response.create' }); }
      };

      const offer = await conn.createOffer(); await conn.setLocalDescription(offer);
      const sdp = await fetch('https://api.openai.com/v1/realtime/calls', { method: 'POST', body: offer.sdp, headers: { Authorization: `Bearer ${tok.value}`, 'Content-Type': 'application/sdp' } });
      if (!sdp.ok) throw new Error(`Realtime connection failed (${sdp.status}). ${await sdp.text()}`.slice(0, 300));
      await conn.setRemoteDescription({ type: 'answer', sdp: await sdp.text() });
    } catch (err: any) {
      setError(err?.name === 'NotAllowedError' ? 'Microphone permission was denied.' : err?.message || 'Connection failed');
      disconnect();
    }
  }, [getContext, lang, handle, disconnect]);

  const sendText = useCallback((text: string) => {
    if (!text.trim()) return;
    setUserText(text);
    send({ type: 'conversation.item.create', item: { type: 'message', role: 'user', content: [{ type: 'input_text', text }] } });
    send({ type: 'response.create' });
  }, []);

  const enableSound = useCallback(() => { audio.current?.play().then(() => setNeedsSound(false)).catch(() => {}); }, []);
  const interrupt = useCallback(() => { send({ type: 'response.cancel' }); send({ type: 'output_audio_buffer.clear' }); setState('idle'); }, []);
  const setMuted = useCallback((m: boolean) => { stream.current?.getAudioTracks().forEach(t => (t.enabled = !m)); setMutedState(m); }, []);
  useEffect(() => () => { disconnect(); audio.current?.remove(); audio.current = null; }, [disconnect]);

  return { needsSound, enableSound, state, error, userText, botText, muted, connect, disconnect, sendText, interrupt, setMuted };
}
