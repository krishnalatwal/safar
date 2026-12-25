import { Link } from 'react-router-dom';
import { destinationBySlug, packageRating, tripTypeLabel } from '../data/travel.js';
import { useStore } from '../lib/store.jsx';
import { useAuth } from '../lib/auth.jsx';

/** Row of 5 stars; `value` may be fractional (partial fill via clip). */
export function Stars({ value, className = 'h-4 w-4' }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, value - (i - 1)));
        return (
          <span key={i} className={`relative inline-block ${className}`}>
            <svg viewBox="0 0 24 24" className="absolute inset-0 h-full w-full text-ink/20" fill="currentColor" aria-hidden="true">
              <path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" />
            </svg>
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <svg viewBox="0 0 24 24" className={`${className} text-clay`} fill="currentColor" aria-hidden="true">
                <path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" />
              </svg>
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** Heart toggle for the wishlist. `tone` picks colours for photo vs plain bg. */
export function WishlistButton({ slug, title, tone = 'photo', className = '' }) {
  const { isSaved, toggleSaved } = useStore();
  const { user, openSignIn } = useAuth();
  const saved = isSaved(slug);
  const styles =
    tone === 'photo'
      ? saved
        ? 'bg-clay text-cream'
        : 'bg-cream/90 text-ink hover:bg-cream'
      : saved
        ? 'bg-clay text-cream'
        : 'bg-sand text-ink/70 hover:bg-mist hover:text-ink';
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!user && !saved) openSignIn('Sign in to save this trip');
        toggleSaved(slug);
      }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from saved trips` : `Save ${title} for later`}
      title={saved ? 'Saved — tap to remove' : 'Save for later'}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-sm transition-colors ${styles} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill={saved ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8z" />
      </svg>
    </button>
  );
}

/** Trip-type chips (Honeymoon, Family, …). */
export function TagChips({ tags = [], dark = false }) {
  if (!tags.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <li
          key={t}
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
            dark ? 'bg-cream/15 text-cream' : 'bg-sand text-pine'
          }`}
        >
          {tripTypeLabel(t)}
        </li>
      ))}
    </ul>
  );
}

/** "★ 4.8 · 4 reviews" line, derived from the seeded reviews. */
export function RatingLine({ pkg, className = '' }) {
  const { t } = useStore();
  const { average, count } = packageRating(pkg);
  if (!count) return null;
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Stars value={average} />
      <span className="font-semibold">{average.toFixed(1)}</span>
      <span className="opacity-70">{t(count === 1 ? 'pkg.review' : 'pkg.reviews', { n: count })}</span>
    </span>
  );
}

/**
 * Compact package card (grid layout) — used on Home "Popular" and Saved.
 * The whole card links to the detail page; the heart sits above the link.
 */
export function PackageGridCard({ pkg }) {
  const { money, t } = useStore();
  const dest = destinationBySlug(pkg.destinationSlug);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_10px_40px_rgba(14,47,44,0.08)] transition-transform duration-300 hover:-translate-y-1.5">
      <div className="relative overflow-hidden">
        <Link to={`/packages/${pkg.slug}`} aria-label={pkg.title}>
          <img
            src={pkg.image}
            alt={pkg.title}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-ink/70 px-3.5 py-1.5 text-xs font-semibold text-cream backdrop-blur">
          {t('pkg.days', { n: pkg.durationDays })}
        </span>
        <WishlistButton slug={pkg.slug} title={pkg.title} className="absolute right-4 top-4" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-clay">{dest?.name}</p>
        <h3 className="mt-2 font-display text-[1.35rem] font-medium leading-snug">
          <Link to={`/packages/${pkg.slug}`} className="hover:text-pine">
            {pkg.title}
          </Link>
        </h3>
        <RatingLine pkg={pkg} className="mt-2.5 text-sm text-ink/80" />
        <div className="mt-3">
          <TagChips tags={pkg.tags} />
        </div>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/70">{pkg.summary}</p>
        <p className="mt-auto pt-5 text-ink/70">
          {t('pkg.from')} <span className="font-display text-2xl font-semibold text-pine">{money(pkg.price)}</span>
          <span className="text-sm"> {t('pkg.perPerson')}</span>
        </p>
      </div>
    </article>
  );
}
