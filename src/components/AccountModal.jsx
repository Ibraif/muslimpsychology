import React, { useEffect, useRef, useState } from 'react';
import { X, User, Mail, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * AccountModal
 * - Minimal, dependency-free modal to “create an account” for first-time users
 * - For now, it just captures name/email/password and returns to parent via onCreate
 * - Parent then saves to localStorage, prefills the Request form, and scrolls to it
 */
const AccountModal = ({ open, onClose, defaultSession, onCreate }) => {
  const overlayRef = useRef(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!open) return;
    setErr('');
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !pw.trim() || !pw2.trim()) {
      setErr('Please fill in all fields.');
      return;
    }
    if (pw !== pw2) {
      setErr('Passwords do not match.');
      return;
    }
    // In a future step, call your backend to create a real account securely.
    onCreate?.({ name, email, session: defaultSession });
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[10000] bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
      onMouseDown={(e) => {
        if (e.target === overlayRef.current) onClose?.();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl border bg-card text-card-foreground shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b bg-secondary/50">
            <div>
              <h3 className="text-lg font-semibold">Create your account</h3>
              <p className="text-xs opacity-70">
                Selected: <span className="font-medium">{defaultSession || '—'}</span>
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-md hover:bg-muted"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
        </div>

        {/* Body */}
        <form onSubmit={submit} className="px-5 py-5 space-y-4">
          {err && <div className="text-red-600 text-sm">{err}</div>}

          <div className="grid gap-1.5">
            <label className="text-sm font-medium">Full Name</label>
            <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2">
              <User className="w-4 h-4 opacity-70" />
              <input
                className="w-full bg-transparent outline-none"
                type="text"
                placeholder="John Smith"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid gap-1.5">
            <label className="text-sm font-medium">Email address</label>
            <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2">
              <Mail className="w-4 h-4 opacity-70" />
              <input
                className="w-full bg-transparent outline-none"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid gap-1.5">
            <label className="text-sm font-medium">Password</label>
            <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2">
              <Lock className="w-4 h-4 opacity-70" />
              <input
                className="w-full bg-transparent outline-none"
                type="password"
                placeholder="••••••••"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid gap-1.5">
            <label className="text-sm font-medium">Confirm password</label>
            <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2">
              <Lock className="w-4 h-4 opacity-70" />
              <input
                className="w-full bg-transparent outline-none"
                type="password"
                placeholder="••••••••"
                value={pw2}
                onChange={(e) => setPw2(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Create Account</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AccountModal;
