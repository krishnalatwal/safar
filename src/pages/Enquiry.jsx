import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { formatINR } from '../data/travel.js';
import { useStore } from '../lib/store.jsx';
import { saveEnquiry } from '../lib/supabase.js';
import { usePageMeta } from '../lib/seo.js';

const FORM_ENDPOINT = 'https://formsubmit.co/ajax/krishnalatwal.official@gmail.com';

const inputClass =
  'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-ink/35 outline-none transition focus:border-pine focus:ring-2 focus:ring-pine/25';
const labelClass = 'mb-2 block text-sm font-semibold text-ink/80';
const errorClass = 'mt-1.5 text-sm font-medium text-clay-dark';

export default function Enquiry() {
  usePageMeta(
    'Plan my trip — Safar Travel Co.',
    'Tell us where your heart is pointing. A proper plan within one working day — no payment, no obligation.'
  );
  const { money, packages, findPackage, t } = useStore();
  const [params] = useSearchParams();
  const preselected = params.get('package') || '';

  const [form, setForm] = useState({
    packageSlug: findPackage(preselected) ? preselected : '',
    date: '',
    travellers: '2',
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const chosen = useMemo(() => findPackage(form.packageSlug), [form.packageSlug, packages]);
  const today = useMemo(() => new Date().toISOString().split('T')[0], []);

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  function validate() {
    const err = {};
    if (!form.packageSlug) err.packageSlug = 'Please choose a package (or pick “Custom trip”).';
    if (!form.date) err.date = 'Please pick a preferred start date.';
    else if (form.date < today) err.date = 'That date is in the past — pick a future date.';
    const travellers = Number(form.travellers);
    if (!Number.isInteger(travellers) || travellers < 1 || travellers > 40)
      err.travellers = 'Between 1 and 40 travellers, please.';
    if (form.name.trim().length < 2) err.name = 'Please tell us your name.';
    if (!/^[+\d][\d\s-]{7,14}$/.test(form.phone.trim()))
      err.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      err.email = 'Please enter a valid email address.';
    setErrors(err);
    return Object.keys(err).length === 0;
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');

    const packageName =
      form.packageSlug === 'custom' ? 'Custom trip' : chosen?.title || form.packageSlug;
    const payload = {
      _subject: `Safar enquiry — ${packageName} (${form.date})`,
      Package: packageName,
      'Preferred start date': form.date,
      Travellers: form.travellers,
      Name: form.name.trim(),
      Phone: form.phone.trim(),
      Email: form.email.trim(),
      Message: form.message.trim() || '(no message)',
      ...(chosen ? { 'Listed price per person': formatINR(chosen.price) } : {}),
    };

    // Email copy via FormSubmit + (when Supabase is connected) a DB row.
    // Success if either channel works; without Supabase this is exactly
    // the Phase 2 behaviour.
    const emailPromise = fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    }).then((res) => res.ok);
    const dbPromise = saveEnquiry({
      package_slug: form.packageSlug,
      package_title: packageName,
      preferred_date: form.date || null,
      travellers: Number(form.travellers) || null,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      message: form.message.trim() || null,
    });
    const [emailOk, dbOk] = await Promise.all([
      emailPromise.catch(() => false),
      dbPromise.catch(() => false),
    ]);
    setStatus(emailOk || dbOk ? 'sent' : 'failed');
  }

  if (status === 'sent') {
    return (
      <section className="mx-auto max-w-3xl px-5 pb-28 pt-44 text-center sm:px-8">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-pine font-display text-4xl text-cream">
          ✓
        </span>
        <h1 className="mt-8 font-display text-4xl font-medium sm:text-5xl">Shukriya, {form.name.trim().split(' ')[0]}!</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink/75">
          Your enquiry for{' '}
          <strong className="text-ink">
            {form.packageSlug === 'custom' ? 'a custom trip' : chosen?.title}
          </strong>{' '}
          starting <strong className="text-ink">{form.date}</strong> is with our
          team. We reply within one working day with availability, a final
          price and next steps.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link to="/packages" className="rounded-full bg-clay px-7 py-3.5 font-semibold text-cream hover:bg-clay-dark">
            Browse more journeys
          </Link>
          <Link to="/" className="rounded-full border-2 border-pine px-7 py-3.5 font-semibold text-pine hover:bg-pine hover:text-cream">
            Back home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-ink pb-16 pt-36 text-cream sm:pt-44">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sand">{t('enq.eyebrow')}</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            {t('enq.title')}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">{t('enq.intro')}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.6fr_1fr]">
        <form onSubmit={onSubmit} noValidate className="space-y-7">
          <div>
            <label htmlFor="package" className={labelClass}>{t('enq.whichJourney')}</label>
            <select id="package" value={form.packageSlug} onChange={set('packageSlug')} className={inputClass}>
              <option value="">{t('enq.choosePackage')}</option>
              {packages.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.title} — {t('pkg.days', { n: p.durationDays })}, {money(p.price)}{t('pkg.perPerson')}
                </option>
              ))}
              <option value="custom">{t('enq.customOption')}</option>
            </select>
            {errors.packageSlug && <p className={errorClass}>{errors.packageSlug}</p>}
            {chosen && (
              <p className="mt-2 text-sm text-ink/60">
                {chosen.durationDays} days · {chosen.groupSize.toLowerCase()} · from{' '}
                <span className="font-semibold text-pine">{money(chosen.price)}</span> per person, taxes included.
              </p>
            )}
          </div>

          <div className="grid gap-7 sm:grid-cols-2">
            <div>
              <label htmlFor="date" className={labelClass}>{t('enq.startDate')}</label>
              <input id="date" type="date" min={today} value={form.date} onChange={set('date')} className={inputClass} />
              {errors.date && <p className={errorClass}>{errors.date}</p>}
            </div>
            <div>
              <label htmlFor="travellers" className={labelClass}>{t('enq.numTravellers')}</label>
              <input
                id="travellers"
                type="number"
                min="1"
                max="40"
                value={form.travellers}
                onChange={set('travellers')}
                className={inputClass}
              />
              {errors.travellers && <p className={errorClass}>{errors.travellers}</p>}
            </div>
          </div>

          <div className="grid gap-7 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>{t('enq.yourName')}</label>
              <input id="name" type="text" autoComplete="name" placeholder="e.g. Meera Kapoor" value={form.name} onChange={set('name')} className={inputClass} />
              {errors.name && <p className={errorClass}>{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="phone" className={labelClass}>{t('enq.phone')}</label>
              <input id="phone" type="tel" autoComplete="tel" placeholder="+91 …" value={form.phone} onChange={set('phone')} className={inputClass} />
              {errors.phone && <p className={errorClass}>{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>{t('enq.email')}</label>
            <input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set('email')} className={inputClass} />
            {errors.email && <p className={errorClass}>{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>
              {t('enq.anything')} <span className="font-normal text-ink/50">{t('book.optional')}</span>
            </label>
            <textarea
              id="message"
              rows="4"
              placeholder="Honeymoon, travelling with parents, vegetarian food, a birthday to celebrate…"
              value={form.message}
              onChange={set('message')}
              className={inputClass}
            />
          </div>

          {status === 'failed' && (
            <div className="rounded-2xl border border-clay/40 bg-clay/10 p-5 text-ink/85" role="alert">
              <p className="font-semibold text-clay-dark">We could not send that just now.</p>
              <p className="mt-1">
                Please try again in a moment — or write to us directly at{' '}
                <a className="font-semibold text-pine underline" href="mailto:hello@safar.travel">
                  hello@safar.travel
                </a>{' '}
                / call <a className="font-semibold text-pine underline" href="tel:+919650923218">+91 96509 23218</a>,
                and mention the trip you picked. Nothing is lost — your details above stay filled in.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full rounded-full bg-clay px-8 py-4 text-lg font-semibold text-cream transition-colors hover:bg-clay-dark disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {status === 'sending' ? t('enq.sending') : t('enq.send')}
          </button>
          <p className="text-sm text-ink/55">
            We reply within one working day. Your details are only used to plan
            this trip — never sold, never spammed.
          </p>
        </form>

        <aside className="space-y-8 lg:pt-2">
          <div className="rounded-[2rem] bg-sand/70 p-8">
            <h2 className="font-display text-2xl font-medium">{t('enq.preferTalk')}</h2>
            <ul className="mt-4 space-y-3 text-ink/80">
              <li>
                <a className="font-semibold text-pine hover:text-clay" href="tel:+919650923218">+91 96509 23218</a>
                <span className="block text-sm text-ink/60">Mon–Sat, 10 am – 7 pm IST</span>
              </li>
              <li>
                <a className="font-semibold text-pine hover:text-clay" href="mailto:hello@safar.travel">hello@safar.travel</a>
                <span className="block text-sm text-ink/60">Replies within one working day</span>
              </li>
              <li>
                <span className="font-semibold">Connaught Place, New Delhi</span>
                <span className="block text-sm text-ink/60">Drop in for chai and a map</span>
              </li>
            </ul>
          </div>
          <div className="px-2">
            <h2 className="font-display text-2xl font-medium">{t('enq.whatNext')}</h2>
            <ol className="mt-4 space-y-4 text-ink/75">
              <li><strong className="text-ink">1. We check availability</strong> for your dates and group size.</li>
              <li><strong className="text-ink">2. You get a final plan</strong> — exact price, stays and day-wise flow, no fine print.</li>
              <li><strong className="text-ink">3. You decide.</strong> A small advance confirms your seats; free date changes up to 21 days prior.</li>
            </ol>
          </div>
        </aside>
      </section>
    </>
  );
}
