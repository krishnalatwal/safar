import { useState } from 'react';
import { saveNewsletterSignup } from '../lib/supabase.js';
import { useStore } from '../lib/store.jsx';

const FORM_ENDPOINT = 'https://formsubmit.co/ajax/krishnalatwal.official@gmail.com';

/**
 * Newsletter signup (Phase 3). Sends via FormSubmit like the enquiry and
 * booking forms, and also saves to Supabase when connected. `tone` picks
 * colours: 'dark' for the footer (on ink), 'light' for page sections.
 */
export default function NewsletterForm({ tone = 'light', idSuffix = '' }) {
  const { t } = useStore();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [error, setError] = useState('');

  const dark = tone === 'dark';
  const inputId = `newsletter-email${idSuffix}`;

  async function onSubmit(e) {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError(t('newsletter.invalid'));
      return;
    }
    setError('');
    setStatus('sending');

    const emailPromise = fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: 'Safar newsletter signup',
        Email: value,
        Source: dark ? 'Footer' : 'Home page',
      }),
    }).then((res) => res.ok);
    const dbPromise = saveNewsletterSignup(value);
    const [emailOk, dbOk] = await Promise.all([
      emailPromise.catch(() => false),
      dbPromise.catch(() => false),
    ]);
    setStatus(emailOk || dbOk ? 'sent' : 'failed');
  }

  if (status === 'sent') {
    return (
      <p
        className={`flex items-center gap-2.5 font-medium ${dark ? 'text-cream' : 'text-pine'}`}
        role="status"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pine font-display text-cream">
          ✓
        </span>
        {t('newsletter.success')}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor={inputId} className="sr-only">
        Email address for the Safar newsletter
      </label>
      <div
        className={`flex overflow-hidden rounded-full border p-1.5 ${
          dark ? 'border-cream/25 bg-cream/10' : 'border-ink/15 bg-white'
        }`}
      >
        <input
          id={inputId}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
            if (status === 'failed') setStatus('idle');
          }}
          className={`min-w-0 flex-1 bg-transparent px-4 py-2 outline-none ${
            dark ? 'text-cream placeholder:text-cream/45' : 'text-ink placeholder:text-ink/40'
          }`}
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="shrink-0 rounded-full bg-clay px-5 py-2.5 font-semibold text-cream transition-colors hover:bg-clay-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'sending' ? t('newsletter.joining') : t('newsletter.join')}
        </button>
      </div>
      {error && (
        <p className={`mt-2 text-sm font-medium ${dark ? 'text-sand' : 'text-clay-dark'}`} role="alert">
          {error}
        </p>
      )}
      {status === 'failed' && (
        <p className={`mt-2 text-sm ${dark ? 'text-cream/80' : 'text-ink/75'}`} role="alert">
          {t('newsletter.failed')}{' '}
          <a className="font-semibold underline" href="mailto:hello@safar.travel">
            hello@safar.travel
          </a>{' '}
          {t('newsletter.failedEnd')}
        </p>
      )}
    </form>
  );
}
