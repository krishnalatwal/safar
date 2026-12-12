import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { destinations, HERO_IMAGE, STORY_IMAGE, CTA_IMAGE } from '../data/travel.js';
import { useStore } from '../lib/store.jsx';
import { usePageMeta } from '../lib/seo.js';

/**
 * Gallery (Phase 4): photo grid reusing destination/package photography,
 * with a keyboard-friendly lightbox. Captions name the place; each frame
 * links to the related package.
 */
export default function Gallery() {
  usePageMeta(
    'Gallery — Safar Travel Co.',
    'Postcards from our routes: Himalaya, Kerala, Rajasthan, Goa, Bali, Dubai and Thailand — places our groups actually stand.'
  );
  const { packages, t } = useStore();
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(-1);

  const photos = useMemo(() => {
    const items = [
      { src: HERO_IMAGE, caption: 'Above the clouds, Himalaya', type: 'india', slug: 'manali-himalaya' },
      { src: STORY_IMAGE, caption: 'The road out of town', type: 'india', slug: null },
      { src: CTA_IMAGE, caption: 'Maps, cameras and plans', type: 'india', slug: null },
    ];
    for (const d of destinations) {
      const pkg = packages.find((p) => p.destinationSlug === d.slug);
      items.push({ src: d.image, caption: `${d.name} — ${d.places}`, type: d.type, slug: pkg?.slug });
      if (pkg) items.push({ src: pkg.image, caption: pkg.title, type: d.type, slug: pkg.slug });
    }
    return items;
  }, [packages]);

  const shown = photos.filter((p) => filter === 'all' || p.type === filter);

  const close = useCallback(() => setLightbox(-1), []);
  const step = useCallback(
    (dir) => setLightbox((i) => (i < 0 ? i : (i + dir + shown.length) % shown.length)),
    [shown.length]
  );

  useEffect(() => {
    if (lightbox < 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, close, step]);

  const filters = [
    { key: 'all', label: t('gallery.all') },
    { key: 'india', label: t('pkg.india') },
    { key: 'international', label: t('pkg.international') },
  ];
  const current = lightbox >= 0 ? shown[lightbox] : null;

  return (
    <>
      <section className="bg-ink pb-16 pt-36 text-cream sm:pt-44">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sand">{t('gallery.eyebrow')}</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            {t('gallery.title')}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">{t('gallery.intro')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter photos">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                filter === f.key
                  ? 'bg-pine text-cream'
                  : 'bg-sand text-ink/75 hover:bg-mist hover:text-ink'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-12 columns-2 gap-5 lg:columns-3 [&>*]:mb-5">
          {shown.map((photo, i) => (
            <button
              key={`${photo.src}-${i}`}
              type="button"
              onClick={() => setLightbox(i)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-[1.5rem] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              aria-label={`View photo: ${photo.caption}`}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-5 pb-4 pt-12 text-sm font-semibold text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {photo.caption}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-sm"
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4 text-cream sm:px-8">
            <p className="text-sm font-semibold text-cream/70">
              {lightbox + 1} / {shown.length}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Close photo"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 font-display text-2xl text-cream transition-colors hover:bg-cream/25"
            >
              ×
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-20"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.src}
              alt={current.caption}
              className="max-h-[72svh] w-auto max-w-full rounded-[1.5rem] object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 font-display text-3xl text-cream transition-colors hover:bg-cream/25 sm:left-6"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 font-display text-3xl text-cream transition-colors hover:bg-cream/25 sm:right-6"
            >
              ›
            </button>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 pb-8 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display text-xl italic text-cream">{current.caption}</p>
            {current.slug && (
              <Link
                to={`/packages/${current.slug}`}
                className="font-semibold text-sand underline decoration-clay decoration-2 underline-offset-4 hover:text-cream"
              >
                {t('pkg.viewItinerary')} →
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}
