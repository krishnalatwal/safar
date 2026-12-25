import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth.jsx';

export default function SignInModal() {
  const { modal, closeSignIn, signInWithGoogle, sendOtp, verifyOtp } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [stage, setStage] = useState('choose'); // choose | code
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!modal) return null;

  async function onSendCode(e) {
    e.preventDefault();
    setBusy(true); setError('');
    const err = await sendOtp(email.trim());
    setBusy(false);
    if (err) setError(err.message);
    else setStage('code');
  }

  async function onVerify(e) {
    e.preventDefault();
    setBusy(true); setError('');
    const err = await verifyOtp(email.trim(), code.trim());
    setBusy(false);
    if (err) { setError('That code did not work. Check and retry.'); return; }
    const next = modal.next;
    closeSignIn();
    if (next) navigate(next);
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-ink/60 p-4 backdrop-blur-sm sm:items-center" role="dialog" aria-modal="true">
      <div className="w-full max-w-md rounded-[2rem] bg-cream p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-clay">Safar account</p>
            <h2 className="mt-2 font-display text-3xl font-medium text-ink">{modal.reason}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              Track your booking status, saved journeys and trip history in one place.
            </p>
          </div>
          <button type="button" onClick={closeSignIn} aria-label="Close" className="rounded-full border border-ink/15 px-3 py-1 text-ink/60 hover:text-ink">✕</button>
        </div>

        <button type="button" onClick={signInWithGoogle} className="mt-7 w-full rounded-full bg-ink px-6 py-3.5 font-semibold text-cream hover:bg-pine">
          Continue with Google
        </button>

        <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-widest text-ink/40">
          <span className="h-px flex-1 bg-ink/10" /> or email code <span className="h-px flex-1 bg-ink/10" />
        </div>

        {stage === 'choose' ? (
          <form onSubmit={onSendCode} className="space-y-3">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
              className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink outline-none focus:border-pine focus:ring-2 focus:ring-pine/25" />
            <button type="submit" disabled={busy} className="w-full rounded-full bg-clay px-6 py-3.5 font-semibold text-cream hover:bg-clay-dark disabled:opacity-60">
              {busy ? 'Sending…' : 'Email me a sign-in code'}
            </button>
          </form>
        ) : (
          <form onSubmit={onVerify} className="space-y-3">
            <p className="text-sm text-ink/65">Code sent to <strong className="text-ink">{email}</strong></p>
            <input inputMode="numeric" required value={code} onChange={(e) => setCode(e.target.value)} placeholder="6-digit code"
              className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-center text-lg tracking-[0.4em] text-ink outline-none focus:border-pine focus:ring-2 focus:ring-pine/25" />
            <button type="submit" disabled={busy} className="w-full rounded-full bg-clay px-6 py-3.5 font-semibold text-cream hover:bg-clay-dark disabled:opacity-60">
              {busy ? 'Verifying…' : 'Verify & sign in'}
            </button>
          </form>
        )}
        {error && <p className="mt-4 rounded-xl bg-clay/10 px-4 py-3 text-sm text-clay-dark" role="alert">{error}</p>}
      </div>
    </div>
  );
}
