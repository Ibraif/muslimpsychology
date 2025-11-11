import React, { useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ShieldCheck, X } from 'lucide-react';

/**
 * TermsModal
 * - Shows your Terms & Conditions
 * - Requires explicit checkbox acceptance
 * - Close on ESC or backdrop click
 */
const TermsModal = ({ open, onClose, accepted, onAcceptChange, onContinue, pending }) => {
  const overlayRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[10000] bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
      onMouseDown={(e) => {
        if (e.target === overlayRef.current) onClose?.();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl border bg-card text-card-foreground shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b bg-secondary/50">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Terms & Client Agreement</h3>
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
        <div className="max-h-[55vh] overflow-y-auto px-5 py-4 space-y-4 text-sm leading-6">
          <p className="font-medium">
            By completing payment, you agree to the following:
          </p>

          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Session length:</strong> All sessions are double session — up to 90 minutes long.
            </li>
            <li>
              <strong>Rescheduling:</strong> Requires 48 hours’ notice.
            </li>
            <li>
              <strong>Early end / late cancellation:</strong> You may end a session early or cancel after the 48-hour window; however, in these cases you are <em>not</em> entitled to a refund.
            </li>
            <li>
              <strong>Refunds:</strong> Money-back guarantee on <em>unused</em> packages within 30 days. Single-session payments are only transferable to the cost of your next session and are not refundable monetarily.
            </li>
            <li>
              <strong>10-session package guarantee:</strong> If you booked the 10-session package, attended all sessions punctually within one year, and still do not see any progress at all, you are entitled to a full refund.
            </li>
            <li>
              By continuing you accept our <a href="/privacy" className="underline hover:text-primary">Privacy Policy</a> and <a href="/terms" className="underline hover:text-primary">Terms</a>.
            </li>
          </ul>

          <label className="flex items-start gap-3 mt-2 select-none">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4"
              checked={accepted}
              onChange={(e) => onAcceptChange?.(e.target.checked)}
            />
            <span>I have read and agree to the Terms & Client Agreement above.</span>
          </label>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-5 py-4 border-t bg-secondary/50">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={onContinue} disabled={!accepted || pending}>
            {pending ? 'Redirecting…' : 'Continue to Payment'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TermsModal;
