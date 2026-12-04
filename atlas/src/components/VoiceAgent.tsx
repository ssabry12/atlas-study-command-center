'use client';
import { useEffect, useRef, useState } from 'react';
import { useRealtime } from './useRealtime';

const LABEL: Record<string, string> = { off: 'Tap the orb to start', connecting: 'Connecting…', idle: 'Listening for you', listening: 'Listening…', thinking: 'Thinking…', speaking: 'Speaking…' };
const ORB: Record<string, string> = { off: 'idle', connecting: 'thinking', idle: 'idle', listening: 'listening', thinking: 'thinking', speaking: 'speaking' };

export default function VoiceAgent({ open, onClose, startBrief, getContext, runTool }: {
  open: boolean; onClose: () => void; startBrief: number;
  getContext: () => unknown; runTool: (n: string, a: any) => Promise<any>;
}) {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [chips, setChips] = useState<{ id: number; t: string }[]>([]);
  const [text, setText] = useState('');
  const note = (t: string) => { const id = Date.now() + Math.random(); setChips(c => [...c, { id, t }]); setTimeout(() => setChips(c => c.filter(x => x.id !== id)), 7000); };
  const v = useRealtime({ getContext, lang, runTool, onToolNote: note });
  const briefRef = useRef(0);

  const brief = () => (lang === 'ar' ? 'جهزلي خطة النهارده' : 'Give me my morning briefing for today.');
  useEffect(() => { if (open && startBrief !== briefRef.current) { briefRef.current = startBrief; if (v.state === 'off') v.connect(brief()); else v.sendText(brief()); } }, [open, startBrief]); // eslint-disable-line
  useEffect(() => { if (!open) v.disconnect(); }, [open]); // eslint-disable-line
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape' && open) onClose(); }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [open, onClose]);
  if (!open) return null;

  const live = v.state !== 'off' && v.state !== 'connecting';
  const orbClick = () => { if (v.state === 'off') v.connect(); else if (v.state === 'speaking') v.interrupt(); };

  return (
    <div className="ag" role="dialog" aria-modal="true" aria-label="Voice assistant">
      <button className="agx" onClick={onClose} aria-label="Close">✕</button>
      <div className="agm">
        <div className="st">{LABEL[v.state]}</div>
        <button className="orb" data-s={ORB[v.state]} onClick={orbClick} aria-label="Voice orb"><i /><i /><i /></button>
        <div className="q" dir="auto">{v.userText}</div>
        <div className={'cap' + (v.error ? ' er' : '')} dir="auto" aria-live="polite">{v.error || v.botText}</div>
        {v.needsSound && <button className="pb2" onClick={v.enableSound}>🔊 Tap to enable sound</button>}
        <div className="chp">{chips.map(c => <span key={c.id} className="chip">{c.t}</span>)}</div>
      </div>
      <div className="agf">
        <div className="agr">
          <button className="pb2" onClick={() => (live ? v.sendText(brief()) : v.connect(brief()))}>☀ Morning briefing</button>
          <button className="pb2" onClick={() => setLang(l => (l === 'en' ? 'ar' : 'en'))} disabled={live} title={live ? 'Change before starting a session' : ''}>{lang === 'en' ? 'English' : 'عربي'}</button>
          {live && <button className="pb2" onClick={() => v.setMuted(!v.muted)}>{v.muted ? 'Mic off' : 'Mic on'}</button>}
          {v.state !== 'off' && <button className="pb2" onClick={v.disconnect}>End session</button>}
        </div>
        <div className="agi">
          <input value={text} onChange={e => setText(e.target.value)} placeholder="Or type a message…" autoComplete="off"
            onKeyDown={e => { if (e.key === 'Enter' && text.trim()) { live ? v.sendText(text) : v.connect(text); setText(''); } }} />
          <button onClick={() => { if (text.trim()) { live ? v.sendText(text) : v.connect(text); setText(''); } }}>Send</button>
        </div>
      </div>
    </div>
  );
}
