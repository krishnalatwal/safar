import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  destinationBySlug,
  groupCap,
  upcomingDepartures,
  formatDateLong,
  formatINR,
  toISODate,
  USD_RATE,
} from '../data/travel.js';
import { useStore } from '../lib/store.jsx';
import { RatingLine, TagChips } from '../components/ui.jsx';
import { createBooking } from '../lib/api.js';
import { postToFormSubmit } from '../lib/formSubmit.js';
import { usePageMeta } from '../lib/seo.js';
import { useAuth } from '../lib/auth.jsx';
import { useEffect } from 'react';


const inputClass =
  'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-ink/35 outline-none transition focus:border-pine focus:ring-2 focus:ring-pine/25';
const labelClass = 'mb-2 block text-sm font-semibold text-ink/80';
const errorClass = 'mt-1.5 text-sm font-medium text-clay-dark';

const STEP_KEYS = ['book.step1', 'book.step2', 'book.step3'];

function makeBookingRef() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no ambiguous 0/O/1/I/L
  let suffix = '';
  for (let i = 0; i < 6; i += 1) suffix += chars[Math.floor(Math.random() * chars.length)];
  return `SFR-${suffix}`;
}

function Progress({ step }) {
  const { t } = useStore();
  return (
    <ol className="flex items-center gap-2 sm:gap-3" aria-label="Booking progress">
      {STEP_KEYS.map((labelKey, i) => {
        const label = t(labelKey);
        const n = i + 1;
        const state = n < step ? 'done' : n === step ? 'current' : 'todo';
        return (
          <li key={label} className="flex flex-1 items-center gap-2 sm:gap-3" aria-current={state === 'current' ? 'step' : undefined}>
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-base font-semibold ${
                state === 'done'
                  ? 'bg-pine text-cream'
                  : state === 'current'
                    ? 'bg-clay text-cream'
                    : 'bg-sand text-ink/50'
              }`}
            >
              {state === 'done' ? '✓' : n}
            </span>
            <span
              className={`hidden text-sm font-semibold sm:inline ${
                state === 'todo' ? 'text-ink/45' : 'text-ink'
              }`}
            >
              {label}
            </span>
            {n < STEP_KEYS.length && <span aria-hidden="true" className={`h-px flex-1 ${state === 'done' ? 'bg-pine' : 'bg-ink/15'}`} />}
          </li>
        );
      })}
    </ol>
  );
}

export default function Booking() {
  usePageMeta('Book your trip — Safar Travel Co.', 'Three short steps and your seats are requested. No payment now — we confirm availability first.');
  const { slug } = useParams();
  const [params] = useSearchParams();
  const { money, currency, findPackage, t } = useStore();
  const { user, loading: authLoading, openSignIn, accessToken } = useAuth();
  const pkg = findPackage(slug);

  const departures = useMemo(() => upcomingDepartures(4), []);
  const today = useMemo(() => toISODate(new Date()), []);
  const cap = pkg ? groupCap(pkg) : 16;

  const [step, setStep] = useState(1);
  const [date, setDate] = useState(() => {
    const fromUrl = params.get('date') || '';
    return /^\d{4}-\d{2}-\d{2}$/.test(fromUrl) && fromUrl >= today ? fromUrl : '';
  });
  const [travellers, setTravellers] = useState(2);
  const [details, setDetails] = useState({ name: '', phone: '', email: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | confirmed
  const [sendFailed, setSendFailed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  if (!pkg) {
    return (
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-44 text-center sm:px-8">
        <h1 className="font-display text-4xl font-medium">That journey has wandered off</h1>
        <p className="mt-4 text-ink/70">The package you are trying to book does not exist (yet).</p>
        <Link to="/packages" className="mt-8 inline-block rounded-full bg-clay px-7 py-3.5 font-semibold text-cream hover:bg-clay-dark">
          {t('detail.browseAll')}
        </Link>
      </section>
    );
  }

  const dest = destinationBySlug(pkg.destinationSlug);
  const total = pkg.price * travellers;

  const setDetail = (field) => (e) => {
    setDetails((d) => ({ ...d, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  function validateStep1() {
    const err = {};
    if (!date) err.date = 'Please pick a departure date.';
    else if (date < today) err.date = 'That date is in the past — pick a future date.';
    if (travellers < 1 || travellers > cap)
      err.travellers = `This group departure takes up to ${cap} travellers.`;
    setErrors(err);
    return Object.keys(err).length === 0;
  }

  function validateStep2() {
    const err = {};
    if (details.name.trim().length < 2) err.name = 'Please tell us your name.';
    if (!/^[+\d][\d\s-]{7,14}$/.test(details.phone.trim()))
      err.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim()))
      err.email = 'Please enter a valid email address.';
    setErrors(err);
    return Object.keys(err).length === 0;
  }

  useEffect(() => {
    if (!authLoading && !user) openSignIn('Sign in to book this journey', `/book/${slug}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading, user]);

  async function confirmBooking() {
    const ref = makeBookingRef();
    setBookingRef(ref);
    setStatus('sending');

    const payload = {
      _subject: `Safar booking ${ref} — ${pkg.title} (${date})`,
      'Booking reference': ref,
      Package: pkg.title,
      Destination: dest?.name || '',
      'Departure date': formatDateLong(date),
      Travellers: travellers,
      'Price per person': formatINR(pkg.price),
      'Total (INR)': formatINR(total),
      ...(currency === 'USD' ? { 'Total shown to customer': `${money(total)} (demo rate ₹${USD_RATE} = $1)` } : {}),
      Name: details.name.trim(),
      Phone: details.phone.trim(),
      Email: details.email.trim(),
      Notes: details.notes.trim() || '(no notes)',
    };

    // Durable save first via Safar API (server validates + reprices);
    // FormSubmit email is only an alert copy.
    const apiResult = await createBooking({
      accessToken: await accessToken(),
      packageSlug: pkg.slug,
      departureDate: date,
      travellers,
      name: details.name.trim(),
      phone: details.phone.trim(),
      email: details.email.trim(),
      notes: details.notes.trim() || null,
    });
    if (apiResult.ok && apiResult.data?.reference) {
      setBookingRef(apiResult.data.reference);
      payload['Booking reference'] = apiResult.data.reference;
      payload._subject = `Safar booking ${apiResult.data.reference} — ${pkg.title} (${date})`;
    }
    const emailOk = await postToFormSubmit(payload);
    if (!apiResult.ok && !emailOk) setSendFailed(true);
    setStatus('confirmed');
    window.scrollTo(0, 0);
  }

  /* ---------------- Confirmation ---------------- */
  if (status === 'confirmed') {
    return (
      <section className="mx-auto max-w-3xl px-5 pb-28 pt-40 sm:px-8 sm:pt-44">
        <div className="text-center">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-pine font-display text-4xl text-cream">
            ✓
          </span>
          <h1 className="mt-8 font-display text-4xl font-medium sm:text-5xl">
            Booking received, {details.name.trim().split(' ')[0]}!
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink/75">
            You are on your way to <strong className="text-ink">{dest?.name}</strong>. Keep
            your booking reference handy — our travel expert will call you
            within one working day to confirm availability.
          </p>
        </div>

        <div className="mt-10 rounded-[2rem] border-2 border-dashed border-pine/40 bg-white p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-ink/50">Booking reference</p>
              <p className="mt-1 font-display text-4xl font-semibold tracking-wide text-pine">{bookingRef}</p>
            </div>
            <TagChips tags={pkg.tags} />
          </div>
          <dl className="mt-7 grid gap-x-8 gap-y-3 border-t border-ink/10 pt-7 sm:grid-cols-2">
            <div className="flex justify-between gap-4"><dt className="text-ink/55">Journey</dt><dd className="text-right font-semibold">{pkg.title}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-ink/55">Departure</dt><dd className="text-right font-semibold">{formatDateLong(date)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-ink/55">Duration</dt><dd className="text-right font-semibold">{pkg.durationDays} days</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-ink/55">Travellers</dt><dd className="text-right font-semibold">{travellers}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-ink/55">Lead traveller</dt><dd className="text-right font-semibold">{details.name.trim()}</dd></div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink/55">Total</dt>
              <dd className="text-right font-display text-xl font-semibold text-pine">{money(total)}</dd>
            </div>
          </dl>
          {currency === 'USD' && (
            <p className="mt-4 text-sm text-ink/55">
              USD shown at a demo rate (₹{USD_RATE} = $1). Final billing is {formatINR(total)}.
            </p>
          )}
        </div>

        {sendFailed && (
          <div className="mt-6 rounded-2xl border border-clay/40 bg-clay/10 p-5 text-ink/85" role="alert">
            <p className="font-semibold text-clay-dark">One hiccup — we could not email this booking just now.</p>
            <p className="mt-1">
              Please call or WhatsApp{' '}
              <a className="font-semibold text-pine underline" href="tel:+919650923218">+91 96509 23218</a>{' '}
              or write to{' '}
              <a className="font-semibold text-pine underline" href="mailto:krishnalatwal.official@gmail.com">krishnalatwal.official@gmail.com</a>{' '}
              and quote reference <strong>{bookingRef}</strong>. Your seats are held once we confirm on the call.
            </p>
            <a
              className="mt-3 inline-block rounded-full bg-pine px-5 py-2.5 font-semibold text-cream hover:bg-pine-dark"
              href={`https://wa.me/919650923218?text=${encodeURIComponent(`Hi Safar, I just booked ${pkg.title} for ${formatDateLong(date)} (${travellers} travellers, ${formatINR(total)}). Reference ${bookingRef}. Name: ${details.name.trim()}, Phone: ${details.phone.trim()}`)}`}
              target="_blank" rel="noreferrer"
            >
              Send booking on WhatsApp instead
            </a>
          </div>
        )}

        <div className="mt-10">
          <h2 className="font-display text-2xl font-medium">What happens next</h2>
          <ol className="mt-4 space-y-4 text-ink/75">
            <li><strong className="text-ink">1. We call you</strong> within one working day to confirm availability for {formatDateLong(date)}.</li>
            <li><strong className="text-ink">2. A small advance</strong> holds your seats — no full payment upfront.</li>
            <li><strong className="text-ink">3. Free date changes</strong> up to 21 days before departure, and a real human on the phone until you are home.</li>
          </ol>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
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

  /* ---------------- Booking steps ---------------- */
  return (
    <>
      <section className="bg-ink pb-14 pt-36 text-cream sm:pt-44">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sand">{t('book.eyebrow')}</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            {pkg.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">{t('book.intro')}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <Progress step={step} />

          {/* Step 1 — trip */}
          {step === 1 && (
            <div className="mt-10">
              <h2 className="font-display text-3xl font-medium">{t('book.whenTitle')}</h2>

              <p className="mt-8 text-sm font-semibold text-ink/80">{t('book.groupDepartures')}</p>
              <div className="mt-3 flex flex-wrap gap-3" role="group" aria-label="Group departure dates">
                {departures.map((iso) => (
                  <button
                    key={iso}
                    type="button"
                    aria-pressed={date === iso}
                    onClick={() => {
                      setDate(iso);
                      setErrors((err) => ({ ...err, date: undefined }));
                    }}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                      date === iso ? 'bg-pine text-cream' : 'bg-sand text-ink/80 hover:bg-mist hover:text-ink'
                    }`}
                  >
                    {formatDateLong(iso)}
                  </button>
                ))}
              </div>

              <div className="mt-7 max-w-xs">
                <label htmlFor="custom-date" className={labelClass}>
                  {t('book.ownDate')} <span className="font-normal text-ink/50">{t('book.privateTrip')}</span>
                </label>
                <input
                  id="custom-date"
                  type="date"
                  min={today}
                  value={departures.includes(date) ? '' : date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setErrors((err) => ({ ...err, date: undefined }));
                  }}
                  className={inputClass}
                />
              </div>
              {errors.date && <p className={errorClass}>{errors.date}</p>}
              {date && !errors.date && (
                <p className="mt-3 text-sm text-ink/65" aria-live="polite">
                  Departing <strong className="text-ink">{formatDateLong(date)}</strong> · back around{' '}
                  {formatDateLong(toISODate(new Date(new Date(`${date}T00:00:00`).getTime() + (pkg.durationDays - 1) * 86400000)))}
                </p>
              )}

              <div className="mt-10">
                <p className="text-sm font-semibold text-ink/80" id="travellers-label">
                  {t('book.howMany')}
                </p>
                <div className="mt-3 flex items-center gap-5" role="group" aria-labelledby="travellers-label">
                  <button
                    type="button"
                    aria-label="One fewer traveller"
                    disabled={travellers <= 1}
                    onClick={() => setTravellers((t) => Math.max(1, t - 1))}
                    className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-pine font-display text-2xl text-pine transition-colors hover:bg-pine hover:text-cream disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-pine"
                  >
                    −
                  </button>
                  <span className="min-w-16 text-center font-display text-4xl font-semibold" aria-live="polite">
                    {travellers}
                  </span>
                  <button
                    type="button"
                    aria-label="One more traveller"
                    disabled={travellers >= cap}
                    onClick={() => setTravellers((t) => Math.min(cap, t + 1))}
                    className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-pine font-display text-2xl text-pine transition-colors hover:bg-pine hover:text-cream disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-pine"
                  >
                    +
                  </button>
                </div>
                <p className="mt-3 text-sm text-ink/60">
                  {pkg.groupSize} on this departure.
                  {travellers >= cap && (
                    <>
                      {' '}Bigger party?{' '}
                      <Link to="/enquiry" className="font-semibold text-pine underline decoration-clay decoration-2 underline-offset-4 hover:text-clay">
                        Talk to us about a private group
                      </Link>
                      .
                    </>
                  )}
                </p>
                {errors.travellers && <p className={errorClass}>{errors.travellers}</p>}
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => validateStep1() && setStep(2)}
                  className="rounded-full bg-clay px-8 py-4 text-lg font-semibold text-cream transition-colors hover:bg-clay-dark"
                >
                  {t('book.continue')}
                </button>
                <Link to={`/packages/${pkg.slug}`} className="font-semibold text-pine underline decoration-clay decoration-2 underline-offset-4 hover:text-clay">
                  {t('book.backItinerary')}
                </Link>
              </div>
            </div>
          )}

          {/* Step 2 — details */}
          {step === 2 && (
            <form
              className="mt-10"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                if (validateStep2()) setStep(3);
              }}
            >
              <h2 className="font-display text-3xl font-medium">{t('book.whoTitle')}</h2>
              <p className="mt-3 leading-relaxed text-ink/70">{t('book.whoText')}</p>

              <div className="mt-8 grid gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>{t('book.leadName')}</label>
                  <input id="name" type="text" autoComplete="name" placeholder="e.g. Meera Kapoor" value={details.name} onChange={setDetail('name')} className={inputClass} />
                  {errors.name && <p className={errorClass}>{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>{t('book.phone')}</label>
                  <input id="phone" type="tel" autoComplete="tel" placeholder="+91 …" value={details.phone} onChange={setDetail('phone')} className={inputClass} />
                  {errors.phone && <p className={errorClass}>{errors.phone}</p>}
                </div>
              </div>

              <div className="mt-7">
                <label htmlFor="email" className={labelClass}>{t('book.email')}</label>
                <input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={details.email} onChange={setDetail('email')} className={inputClass} />
                {errors.email && <p className={errorClass}>{errors.email}</p>}
              </div>

              <div className="mt-7">
                <label htmlFor="notes" className={labelClass}>
                  {t('book.notes')} <span className="font-normal text-ink/50">{t('book.optional')}</span>
                </label>
                <textarea
                  id="notes"
                  rows="4"
                  placeholder="Honeymoon, travelling with parents, vegetarian food, a birthday to celebrate…"
                  value={details.notes}
                  onChange={setDetail('notes')}
                  className={inputClass}
                />
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-full border-2 border-pine px-8 py-4 font-semibold text-pine transition-colors hover:bg-pine hover:text-cream"
                >
                  {t('book.back')}
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-clay px-8 py-4 text-lg font-semibold text-cream transition-colors hover:bg-clay-dark"
                >
                  {t('book.reviewBooking')}
                </button>
              </div>
            </form>
          )}

          {/* Step 3 — review */}
          {step === 3 && (
            <div className="mt-10">
              <h2 className="font-display text-3xl font-medium">{t('book.reviewTitle')}</h2>
              <p className="mt-3 leading-relaxed text-ink/70">
                Check everything below, then confirm. Nothing is charged today —
                we call to confirm availability before any advance is due.
              </p>

              <div className="mt-8 space-y-6">
                <div className="rounded-[1.75rem] bg-white p-7 shadow-[0_10px_40px_rgba(14,47,44,0.08)]">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-medium">Your trip</h3>
                    <button type="button" onClick={() => setStep(1)} className="text-sm font-semibold text-pine underline decoration-clay decoration-2 underline-offset-4 hover:text-clay">
                      Edit
                    </button>
                  </div>
                  <dl className="mt-4 space-y-2.5 text-ink/80">
                    <div className="flex justify-between gap-4"><dt className="text-ink/55">Journey</dt><dd className="text-right font-semibold">{pkg.title}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-ink/55">Departure</dt><dd className="text-right font-semibold">{formatDateLong(date)}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-ink/55">Duration</dt><dd className="text-right font-semibold">{pkg.durationDays} days</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-ink/55">Travellers</dt><dd className="text-right font-semibold">{travellers}</dd></div>
                  </dl>
                </div>

                <div className="rounded-[1.75rem] bg-white p-7 shadow-[0_10px_40px_rgba(14,47,44,0.08)]">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-medium">Lead traveller</h3>
                    <button type="button" onClick={() => setStep(2)} className="text-sm font-semibold text-pine underline decoration-clay decoration-2 underline-offset-4 hover:text-clay">
                      Edit
                    </button>
                  </div>
                  <dl className="mt-4 space-y-2.5 text-ink/80">
                    <div className="flex justify-between gap-4"><dt className="text-ink/55">Name</dt><dd className="text-right font-semibold">{details.name.trim()}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-ink/55">Phone</dt><dd className="text-right font-semibold">{details.phone.trim()}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-ink/55">Email</dt><dd className="break-all text-right font-semibold">{details.email.trim()}</dd></div>
                    {details.notes.trim() && (
                      <div>
                        <dt className="text-ink/55">Notes</dt>
                        <dd className="mt-1 leading-relaxed">{details.notes.trim()}</dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="rounded-[1.75rem] bg-sand/70 p-7">
                  <h3 className="font-display text-xl font-medium">Price breakdown</h3>
                  <dl className="mt-4 space-y-2.5 text-ink/80">
                    <div className="flex justify-between gap-4">
                      <dt>{money(pkg.price)} × {travellers} traveller{travellers === 1 ? '' : 's'}</dt>
                      <dd className="font-semibold">{money(total)}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Taxes &amp; fees</dt>
                      <dd className="font-semibold">Included</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-t border-ink/10 pt-4">
                      <dt className="font-semibold">Total</dt>
                      <dd className="font-display text-3xl font-semibold text-pine">{money(total)}</dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-sm text-ink/60">
                    {currency === 'USD'
                      ? `USD at a demo rate (₹${USD_RATE} = $1); final billing is ${formatINR(total)}. `
                      : ''}
                    Due only after we confirm availability — a small advance holds
                    your seats, the balance closer to departure.
                  </p>
                </div>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={status === 'sending'}
                  className="rounded-full border-2 border-pine px-8 py-4 font-semibold text-pine transition-colors hover:bg-pine hover:text-cream disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {t('book.back')}
                </button>
                <button
                  type="button"
                  onClick={confirmBooking}
                  disabled={status === 'sending'}
                  className="rounded-full bg-clay px-8 py-4 text-lg font-semibold text-cream transition-colors hover:bg-clay-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending' ? t('book.confirming') : t('book.confirm')}
                </button>
              </div>
              <p className="mt-4 text-sm text-ink/55">
                Confirming sends this booking to our team. Your details are only
                used to plan this trip — never sold, never spammed.
              </p>
            </div>
          )}
        </div>

        {/* Live summary */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-[2rem] bg-white shadow-[0_10px_40px_rgba(14,47,44,0.08)]">
            <img src={pkg.image} alt={pkg.title} className="aspect-[16/9] w-full object-cover" />
            <div className="p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-clay">
                {dest?.name} · {t('pkg.days', { n: pkg.durationDays })}
              </p>
              <h2 className="mt-2 font-display text-2xl font-medium leading-snug">{pkg.title}</h2>
              <RatingLine pkg={pkg} className="mt-2.5 text-sm text-ink/80" />
              <dl className="mt-6 space-y-2.5 border-t border-ink/10 pt-6 text-ink/80">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/55">{t('book.departure')}</dt>
                  <dd className="text-right font-semibold">{date ? formatDateLong(date) : t('book.pickDate')}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/55">{t('book.travellers')}</dt>
                  <dd className="font-semibold">{travellers}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/55">{t('book.perPerson')}</dt>
                  <dd className="font-semibold">{money(pkg.price)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-ink/10 pt-4">
                  <dt className="font-semibold">{t('book.total')}</dt>
                  <dd className="font-display text-3xl font-semibold text-pine">{money(total)}</dd>
                </div>
              </dl>
              <p className="mt-3 text-sm text-ink/55">
                {t('book.taxesNoPayment')}
                {currency === 'USD' && <span className="block">USD at a demo rate (₹{USD_RATE} = $1).</span>}
              </p>
            </div>
          </div>
          <p className="mt-6 px-2 text-sm leading-relaxed text-ink/60">
            Prefer to talk it through? Call{' '}
            <a className="font-semibold text-pine hover:text-clay" href="tel:+919650923218">+91 96509 23218</a>{' '}
            (Mon–Sat, 10 am – 7 pm IST) or{' '}
            <Link to={`/enquiry?package=${pkg.slug}`} className="font-semibold text-pine underline decoration-clay decoration-2 underline-offset-4 hover:text-clay">
              send an enquiry
            </Link>{' '}
            instead.
          </p>
        </aside>
      </section>
    </>
  );
}
