import { Link, useParams } from 'react-router-dom';
import { stories, storyBySlug, formatStoryDate } from '../data/stories.js';
import { useStore } from '../lib/store.jsx';
import { PackageGridCard } from '../components/ui.jsx';
import { usePageMeta } from '../lib/seo.js';

export default function StoryDetail() {
  const { slug } = useParams();
  const story = storyBySlug(slug);
  const { findPackage, t } = useStore();
  usePageMeta(
    story ? `${story.title} — Safar Travel Co.` : 'Story — Safar Travel Co.',
    story?.excerpt
  );

  if (!story) {
    return (
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-44 text-center sm:px-8">
        <h1 className="font-display text-4xl font-medium">That story has wandered off</h1>
        <p className="mt-4 text-ink/70">The article you are looking for does not exist (yet).</p>
        <Link to="/stories" className="mt-8 inline-block rounded-full bg-clay px-7 py-3.5 font-semibold text-cream hover:bg-clay-dark">
          {t('home.readAllStories')}
        </Link>
      </section>
    );
  }

  const related = findPackage(story.relatedPackage);
  const more = stories.filter((s) => s.slug !== story.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[68svh] items-end overflow-hidden bg-ink text-cream">
        <img src={story.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/40" />
        <div className="relative mx-auto w-full max-w-4xl px-5 pb-14 pt-40 sm:px-8">
          <Link
            to="/stories"
            className="text-sm font-semibold text-cream/85 underline decoration-clay decoration-2 underline-offset-4 hover:text-cream"
          >
            {t('stories.allStories')}
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-sand">
            {story.category} · {t('stories.minRead', { n: story.readMinutes })}
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-6xl">{story.title}</h1>
          <p className="mt-5 text-cream/80">
            {t('stories.by')} <span className="font-semibold text-cream">{story.author}</span> · {story.authorRole} ·{' '}
            {formatStoryDate(story.date)}
          </p>
        </div>
      </section>

      {/* Article body */}
      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="font-display text-2xl italic leading-relaxed text-ink/85">{story.excerpt}</p>
        <div className="rule my-10" />
        {story.body.map((block, i) => {
          if (block.h) {
            return (
              <h2 key={i} className="mb-4 mt-12 font-display text-3xl font-medium first:mt-0">
                {block.h}
              </h2>
            );
          }
          if (block.quote) {
            return (
              <blockquote
                key={i}
                className="my-12 border-l-4 border-clay pl-6 font-display text-2xl italic leading-relaxed text-pine sm:text-3xl"
              >
                “{block.quote}”
              </blockquote>
            );
          }
          return (
            <p key={i} className="mb-6 text-lg leading-[1.85] text-ink/85">
              {block.p}
            </p>
          );
        })}

        <div className="mt-14 flex items-center gap-4 rounded-[1.75rem] bg-sand/70 p-6">
          <span
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-pine font-display text-xl font-semibold text-cream"
          >
            {story.author.split(' ').map((w) => w[0]).slice(0, 2).join('')}
          </span>
          <div>
            <p className="font-semibold">{story.author}</p>
            <p className="text-sm text-ink/65">
              {story.authorRole} at Safar. Writes between departures, usually with chai.
            </p>
          </div>
        </div>
      </article>

      {/* Related package + more stories */}
      <section className="bg-sand/60">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            {related && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">Go see it yourself</p>
                <h2 className="mt-3 font-display text-3xl font-medium">The journey behind this story</h2>
                <div className="mt-8 max-w-sm">
                  <PackageGridCard pkg={related} />
                </div>
              </div>
            )}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">{t('stories.keepReading')}</p>
              <h2 className="mt-3 font-display text-3xl font-medium">{t('stories.moreFromRoad')}</h2>
              <ul className="mt-8 divide-y divide-ink/10">
                {more.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/stories/${s.slug}`} className="group flex items-center gap-5 py-5">
                      <img
                        src={s.image}
                        alt=""
                        loading="lazy"
                        className="hidden h-20 w-28 shrink-0 rounded-2xl object-cover sm:block"
                      />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-clay">
                          {s.category} · {t('stories.minRead', { n: s.readMinutes })}
                        </p>
                        <p className="mt-1 font-display text-xl font-medium leading-snug group-hover:text-pine">
                          {s.title}
                        </p>
                        <p className="mt-1 text-sm text-ink/60">{t('stories.by')} {s.author}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
