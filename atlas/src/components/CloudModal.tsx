'use client';

import { useState } from 'react';
import { createPortal } from 'react-dom';
import type { User } from '@supabase/supabase-js';
import { getSupabaseClient } from '@/lib/supabase';

export type SyncState = 'local' | 'signed_out' | 'syncing' | 'saved' | 'offline' | 'error';

interface CloudModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  syncState: SyncState;
  syncError: string;
  pendingCount: number;
  onRetrySync: () => void;
  onImportJson: (raw: string) => Promise<{ progressCount: number; eventCount: number }>;
  onExportJson: () => void;
  onSignOut: () => Promise<void>;
}

export default function CloudModal({
  open,
  onClose,
  user,
  syncState,
  syncError,
  pendingCount,
  onRetrySync,
  onImportJson,
  onExportJson,
  onSignOut,
}: CloudModalProps) {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  if (!open || typeof document === 'undefined') return null;

  const submitAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = getSupabaseClient();
    if (!sb) return;
    setBusy(true);
    setMsg(null);
    try {
      const cleanEmail = email.trim();
      if (authMode === 'signin') {
        const { error } = await sb.auth.signInWithPassword({ email: cleanEmail, password });
        if (error) throw error;
        onClose();
      } else {
        const { data, error } = await sb.auth.signUp({ email: cleanEmail, password });
        if (error) throw error;
        if (data.session) {
          onClose();
        } else {
          setMsg({
            kind: 'ok',
            text: 'Account created! Check your email to confirm, or turn off "Confirm email" in Supabase Auth settings and sign in.',
          });
          setAuthMode('signin');
        }
      }
    } catch (err: any) {
      setMsg({ kind: 'err', text: err?.message || 'Authentication failed' });
    } finally {
      setBusy(false);
    }
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setMsg(null);
    try {
      const raw = await file.text();
      const res = await onImportJson(raw);
      setMsg({
        kind: 'ok',
        text: `Imported ${res.progressCount} progress entries and ${res.eventCount} calendar events to Supabase.`,
      });
    } catch (err: any) {
      setMsg({ kind: 'err', text: err?.message || 'Invalid JSON backup file' });
    } finally {
      setBusy(false);
    }
  };

  const statusText =
    syncState === 'saved'
      ? 'Synced with Supabase'
      : syncState === 'syncing'
        ? `Syncing${pendingCount ? ` (${pendingCount})` : ''}…`
        : syncState === 'offline'
          ? `Offline — ${pendingCount} change(s) queued locally`
          : syncState === 'error'
            ? `Sync error: ${syncError || 'Check connection'}`
            : 'Not signed in';

  return createPortal(
    <>
      <div className="c3bg" onClick={onClose} />
      <div className="c3p cloud-modal" role="dialog" aria-modal="true" aria-label="Cloud Sync">
        <div className="hd">
          <b className="tt">{user ? 'Supabase Cloud Sync' : 'Sign in to Sync'}</b>
          <button className="x" aria-label="Close" onClick={onClose}>×</button>
        </div>

        {!user ? (
          <form className="cloud-form" onSubmit={submitAuth}>
            <div className="seg cloud-tabs">
              <button type="button" className={authMode === 'signin' ? 'on' : ''} onClick={() => { setAuthMode('signin'); setMsg(null); }}>Sign in</button>
              <button type="button" className={authMode === 'signup' ? 'on' : ''} onClick={() => { setAuthMode('signup'); setMsg(null); }}>Create account</button>
            </div>
            <p className="cloud-desc">
              Sign in once on each device. Your progress and calendar events stay synced across your laptop, phone, and GitHub Pages.
            </p>
            <label className="cloud-field">
              <span>Email</span>
              <input type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
            </label>
            <label className="cloud-field">
              <span>Password</span>
              <input type="password" required minLength={6} autoComplete={authMode === 'signin' ? 'current-password' : 'new-password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 6 characters" />
            </label>
            {msg && <p className={`cloud-msg ${msg.kind}`}>{msg.text}</p>}
            <button type="submit" className="cloud-primary" disabled={busy}>
              {busy ? 'Please wait…' : authMode === 'signin' ? 'Sign in' : 'Create account'}
            </button>
          </form>
        ) : (
          <div className="cloud-account">
            <div className="cloud-row">
              <span>Account</span>
              <b>{user.email}</b>
            </div>
            <div className="cloud-row">
              <span>Status</span>
              <b className={`cloud-badge is-${syncState}`}>{statusText}</b>
            </div>

            {msg && <p className={`cloud-msg ${msg.kind}`}>{msg.text}</p>}

            <div className="cloud-actions">
              <button type="button" className="cloud-btn" onClick={onRetrySync} disabled={busy || syncState === 'syncing'}>
                Sync now
              </button>
              <label className="cloud-btn cloud-upload">
                Import db.json
                <input type="file" accept=".json,application/json" onChange={handleFile} disabled={busy} />
              </label>
              <button type="button" className="cloud-btn" onClick={onExportJson} disabled={busy}>
                Export backup
              </button>
            </div>

            <button
              type="button"
              className="dl2"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await onSignOut();
                  onClose();
                } finally {
                  setBusy(false);
                }
              }}
            >
              Sign out
            </button>
          </div>
        )}
      </div>
    </>,
    document.body,
  );
}
