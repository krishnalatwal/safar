import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  destinationBySlug,
  packageRating,
  upcomingDepartures,
  formatDateLong,
  USD_RATE,
} from '../data/travel.js';
import { useStore } from '../lib/store.jsx';
import { RatingLine, Stars, TagChips, WishlistButton } from '../components/ui.jsx';
import { usePageMeta } from '../lib/seo.js';

export default function PackageDetail() {
  const { slug } = useParams();
  const { money, currency, findPackage, t } = useStore();
  const pkg = findPackage(slug);
  const departures = useMemo(() => upcomingDepartures(4), []);
  usePageMeta(
    pkg ? `${pkg.title} — Safar Travel Co.` : 'Package — Safar Travel Co.',
    pkg?.summary
  );
  const [chosenDate, setChosenDate] = useState('');

  if (!pkg) {
    return (
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-44 text-center sm:px-8">
        <h1 className="font-display text-4xl font-medium">{t('detail.notFoundTitle')}</h1>
        <p className="mt-4 text-ink/70">{t('detail.notFoundText')}</p>
        <Link to="/packages" className="mt-8 inline-block rounded-full bg-clay px-7 py-3.5 font-semibold text-cream hover:bg-clay-dark">
          {t('detail.browseAll')}
        </Link>
      </section>
    );
  }

  const dest = destinationBySlug(pkg.destinationSlug);
  const { average, count } = packageRating(pkg);
  const bookHref = chosenDate ? `/book/${pkg.slug}?date=${chosenDate}` : `/book/${pkg.slug}`;

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[72svh] items-end overflow-hidden bg-ink text-cream">
        <img src={pkg.image} alt={pkg.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/40" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-40 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <Link to="/packages" className="text-sm font-semibold text-cream/85 underline decoration-clay decoration-2 underline-offset-4 hover:text-cream">
              {t('detail.allPackages')}
            </Link>
            <WishlistButton slug={pkg.slug} title={pkg.title} />
          </div>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-sand">
            {dest?.name} · {dest?.places}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium leading-tight sm:text-6xl">{pkg.title}</h1>
          <div className="mt-5">
            <TagChips tags={pkg.tags} dark />
          </div>
          <ul className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 text-cream/85">
            <li><span className="font-display text-xl text-cream">{t('pkg.days', { n: pkg.durationDays })}</span></li>
            <li>
              <RatingLine pkg={pkg} className="text-cream" />
            </li>
            <li>{pkg.groupSize}</li>
            <li>{t('detail.bestSeason')}: {dest?.bestSeason}</li>
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.6fr_1fr]">
        {/* Main column */}
        <div>
          <h2 className="font-display text-3xl font-medium">{t('detail.theJourney')}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">{pkg.summary}</p>
          {dest && <p className="mt-4 leading-relaxed text-ink/70">{dest.blurb}</p>}

          {/* Departure dates */}
          <h2 className="mt-14 font-display text-3xl font-medium">{t('detail.groupDepartures')}</h2>
          <p className="mt-3 leading-relaxed text-ink/70">{t('detail.departuresText')}</p>
          <div className="mt-6 flex flex-wrap gap-3" role="group" aria-label="Upcoming group departure dates">
            {departures.map((iso) => (
              <button
                key={iso}
                type="button"
                aria-pressed={chosenDate === iso}
                onClick={() => setChosenDate((d) => (d === iso ? '' : iso))}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  chosenDate === iso
                    ? 'bg-pine text-cream'
                    : 'bg-sand text-ink/80 hover:bg-mist hover:text-ink'
                }`}
              >
                {formatDateLong(iso)}
              </button>
            ))}
          </div>
          {chosenDate && (
            <p className="mt-4 text-sm text-ink/70" aria-live="polite">
              {t('detail.departing')} <strong className="text-ink">{formatDateLong(chosenDate)}</strong> —{' '}
              <Link to={bookHref} className="font-semibold text-pine underline decoration-clay decoration-2 underline-offset-4 hover:text-clay">
                {t('detail.continueBooking')}
              </Link>
              .
            </p>
          )}

          <h2 className="mt-14 font-display text-3xl font-medium">{t('detail.dayByDay')}</h2>
          <ol className="mt-8 space-y-0">
            {pkg.itinerary.map((d, i) => (
              <li key={d.day} className="relative flex gap-6 pb-10 last:pb-0">
                {i < pkg.itinerary.length - 1 && (
                  <span aria-hidden="true" className="absolute left-[27px] top-14 h-[calc(100%-3.5rem)] w-px bg-ink/15" />
                )}
                <span className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full bg-pine text-cream">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-cream/70">{t('detail.day')}</span>
                  <span className="font-display text-xl font-semibold leading-none">{d.day}</span>
                </span>
                <div className="pt-1">
                  <h3 className="font-display text-2xl font-medium">{d.title}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-ink/75">{d.details}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-10 sm:grid-cols-2">
            <div className="rounded-[1.75rem] bg-sand/70 p-7">
              <h3 className="font-display text-2xl font-medium">{t('detail.included')}</h3>
              <ul className="mt-4 space-y-2.5 text-ink/80">
                {pkg.inclusions.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-0.5 text-pine">✓</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.75rem] border border-ink/10 p-7">
              <h3 className="font-display text-2xl font-medium">{t('detail.notIncluded')}</h3>
              <ul className="mt-4 space-y-2.5 text-ink/70">
                {pkg.exclusions.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-0.5 text-clay">–</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Reviews */}
          <div className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-display text-3xl font-medium">{t('detail.reviewsTitle')}</h2>
              <p className="flex items-center gap-2.5 text-ink/75">
                <Stars value={average} className="h-5 w-5" />
                <span>
                  <strong className="font-display text-xl text-ink">{average.toFixed(1)}</strong> {t('detail.fromReviews', { n: count })}
                </span>
              </p>
            </div>
            <div className="mt-8 space-y-8">
              {pkg.reviews.map((r) => (
                <figure key={`${r.name}-${r.when}`} className="border-b border-ink/10 pb-8 last:border-b-0 last:pb-0">
                  <Stars value={r.stars} />
                  <blockquote className="mt-3 max-w-2xl font-display text-xl italic leading-relaxed text-ink/90">
                    “{r.text}”
                  </blockquote>
                  <figcaption className="mt-3 text-sm text-ink/60">
                    <span className="font-semibold text-ink">{r.name}</span> · travelled {r.when}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* Price / booking card */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[2rem] bg-ink p-8 text-cream">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cream/60">{t('detail.pricePerPerson')}</p>
            <p className="mt-2 font-display text-5xl font-semibold">{money(pkg.price)}</p>
            <p className="mt-1 text-sm text-cream/65">
              {t('detail.taxesTwin')}
              {currency === 'USD' && (
                <span className="block">USD at a demo rate (₹{USD_RATE} = $1); final billing in INR.</span>
              )}
            </p>
            <ul className="mt-7 space-y-3 border-t border-cream/15 pt-7 text-cream/85">
              <li className="flex justify-between"><span>{t('detail.duration')}</span><span className="font-semibold text-cream">{t('pkg.days', { n: pkg.durationDays })}</span></li>
              <li className="flex justify-between"><span>{t('detail.groupSize')}</span><span className="font-semibold text-cream">{pkg.groupSize}</span></li>
              <li className="flex justify-between"><span>{t('detail.bestSeason')}</span><span className="font-semibold text-cream">{dest?.bestSeason}</span></li>
              <li className="flex justify-between"><span>{t('detail.nextDeparture')}</span><span className="font-semibold text-cream">{formatDateLong(departures[0])}</span></li>
              <li className="flex justify-between"><span>{t('detail.dateChanges')}</span><span className="font-semibold text-cream">{t('detail.freePrior')}</span></li>
            </ul>
            <Link
              to={bookHref}
              className="mt-8 block rounded-full bg-clay px-6 py-4 text-center font-semibold text-cream transition-colors hover:bg-clay-dark"
            >
              {chosenDate ? t('detail.bookDeparture', { date: formatDateLong(chosenDate) }) : t('pkg.bookThisTrip')}
            </Link>
            <Link
              to={`/enquiry?package=${pkg.slug}`}
              className="mt-3 block rounded-full border border-cream/35 px-6 py-3.5 text-center font-semibold text-cream transition-colors hover:bg-cream hover:text-ink"
            >
              {t('detail.askFirst')}
            </Link>
            <p className="mt-4 text-center text-sm text-cream/60">{t('detail.noPaymentNow')}</p>
          </div>
          <p className="mt-6 px-2 text-sm leading-relaxed text-ink/60">
            Travelling as a family or a private group? This route can run as a
            private departure on your dates — pick your own date in the booking
            and mention it in the notes.
          </p>
        </aside>
      </section>
    </>
  );
}
