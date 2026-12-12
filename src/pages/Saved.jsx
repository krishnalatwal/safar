import { Link } from 'react-router-dom';
import { useStore } from '../lib/store.jsx';
import { PackageGridCard } from '../components/ui.jsx';
import { usePageMeta } from '../lib/seo.js';

export default function Saved() {
  usePageMeta('Saved trips — Safar Travel Co.', 'Journeys you are dreaming about, saved on this device.');
  const { wishlist, packages, t } = useStore();
  const saved = wishlist
    .map((slug) => packages.find((p) => p.slug === slug))
    .filter(Boolean);

  return (
    <>
      <section className="bg-ink pb-16 pt-36 text-cream sm:pt-44">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sand">{t('saved.eyebrow')}</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            {t('saved.title')}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">
            {saved.length
              ? `${saved.length} ${saved.length === 1 ? 'trip' : 'trips'} saved on this device. Compare them, share the page with your travel partner, and book when the dates line up.`
              : 'Tap the heart on any package and it will wait for you here — no account needed.'}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        {saved.length === 0 ? (
          <div className="mx-auto max-w-xl text-center">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sand text-clay">
              <svg
                viewBox="0 0 24 24"
                className="h-9 w-9"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8z" />
              </svg>
            </span>
            <h2 className="mt-8 font-display text-3xl font-medium">{t('saved.emptyTitle')}</h2>
            <p className="mt-3 leading-relaxed text-ink/70">
              Browse the packages and tap the heart on the ones that make your
              heart beat faster. They will be waiting here when you come back.
            </p>
            <Link
              to="/packages"
              className="mt-8 inline-block rounded-full bg-clay px-7 py-3.5 font-semibold text-cream transition-colors hover:bg-clay-dark"
            >
              {t('saved.browse')}
            </Link>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {saved.map((p) => (
                <PackageGridCard key={p.slug} pkg={p} />
              ))}
            </div>
            <p className="mt-14 text-center text-ink/70">
              Can’t decide between them?{' '}
              <Link to="/enquiry" className="font-semibold text-pine underline decoration-clay decoration-2 underline-offset-4 hover:text-clay">
                Tell us your dates
              </Link>{' '}
              and we will help you choose.
            </p>
          </>
        )}
      </section>
    </>
  );
}
