import { Link } from 'react-router-dom';
import { STORY_IMAGE, CTA_IMAGE } from '../data/travel.js';
import { useStore } from '../lib/store.jsx';
import { usePageMeta } from '../lib/seo.js';

const team = [
  {
    name: 'Arjun Malhotra',
    role: 'Founder & route designer',
    bio: 'Started Safar after a decade of planning trips for friends who kept asking. Has ridden every route on this site at least twice — once to build it, once to check it still deserves to exist.',
  },
  {
    name: 'Sara Thomas',
    role: 'Head of operations',
    bio: 'The calm voice on the phone and the reason transfers happen on time. Sara negotiates with hotels, boat crews and airlines so travellers never have to.',
  },
  {
    name: 'Tenzin Angmo',
    role: 'Himalaya trip leader',
    bio: 'Born in Leh, raised on mountain roads. Tenzin leads our Himalaya departures and can read weather in the clouds an hour before the forecast does.',
  },
  {
    name: 'Rohan Pillai',
    role: 'South India lead',
    bio: 'Kerala is home, Goa is a second one. Rohan knows which houseboat cook makes the best karimeen and which Fontainhas bakery still uses a wood oven.',
  },
];

const values = [
  {
    title: 'Slow over more',
    text: 'We would rather you know one valley properly than photograph five from a car window. Every route has breathing room built in — afternoons with nothing scheduled are a feature, not a gap.',
  },
  {
    title: 'Local first',
    text: 'Guides from the place, family-run stays, drivers we know by name. Money spent on a Safar trip stays largely in the communities you visit.',
  },
  {
    title: 'Honest prices',
    text: 'Taxes included, inclusions listed, exclusions in plain sight. If a cost might surprise you on the road, we would rather tell you now than apologise later.',
  },
  {
    title: 'Small on purpose',
    text: 'Sixteen travellers maximum, usually fewer. It is the difference between a group tour and travelling with friends you have not met yet.',
  },
];

export default function About() {
  usePageMeta(
    'About — Safar Travel Co.',
    'A small company with a long memory for roads: small-group journeys led by locals, honest prices, and 12,000 travellers hosted since 2019.'
  );
  const { t } = useStore();
  return (
    <>
      <section className="bg-ink pb-16 pt-36 text-cream sm:pt-44">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sand">{t('about.eyebrow')}</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            {t('about.title')}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">
            Safar began in 2019 with one houseboat, six friends of friends, and
            a stubborn belief: the best trips in India are slow ones, led by
            people who live there.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <img
          src={STORY_IMAGE}
          alt="A road winding through open country at golden hour"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-[2rem] object-cover"
        />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">Our story</p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight">
            From one houseboat to <em className="italic text-pine">12,000 travellers</em>
          </h2>
          <div className="mt-6 space-y-5 leading-relaxed text-ink/80">
            <p>
              The first Safar trip was not a business plan. Arjun had spent
              years being the friend who “knows Kerala” — booking houseboats,
              arguing with taxi stands, finding the toddy shop with the good
              karimeen. In December 2019 he charged six strangers a fair price
              to do it properly, and they went home and told everyone.
            </p>
            <p>
              Six years on, we run seven hand-built routes across India, Bali,
              Dubai and Thailand — still small, still led by locals, still
              priced without fine print. We have turned down growth that would
              mean bigger groups and thinner trips. Some things are worth
              keeping slow.
            </p>
            <p>
              What has not changed: every route is travelled by our own team
              before it is sold, every guide is from the place you are
              visiting, and a real human answers the phone from booking to
              homecoming.
            </p>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8">
            {[
              ['2019', 'founded in Delhi'],
              ['12k+', 'travellers hosted'],
              ['4.7 / 5', 'average trip rating'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-3xl font-medium text-pine">{v}</dd>
                <dd className="mt-1 text-sm text-ink/60">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Values */}
      <section className="bg-sand/60">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">What we believe</p>
          <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Four promises, kept</h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            {values.map((v, i) => (
              <div key={v.title} className="flex gap-6">
                <span className="font-display text-2xl italic text-clay">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-2xl font-medium">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/75">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">The people</p>
        <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Meet the team</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <article
              key={member.name}
              className="flex flex-col rounded-[1.75rem] bg-white p-7 shadow-[0_10px_40px_rgba(14,47,44,0.08)]"
            >
              <span
                aria-hidden="true"
                className="flex h-16 w-16 items-center justify-center rounded-full bg-pine font-display text-2xl font-semibold text-cream"
              >
                {member.name.split(' ').map((w) => w[0]).join('')}
              </span>
              <h3 className="mt-5 font-display text-2xl font-medium">{member.name}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-clay">{member.role}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/75">{member.bio}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-2xl leading-relaxed text-ink/70">
          Plus a family of local guides, drivers, boat crews and homestay hosts
          across seven destinations — the real reason Safar trips feel the way
          they do.
        </p>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <img src={CTA_IMAGE} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="relative mx-auto max-w-6xl px-5 py-24 text-center sm:px-8">
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-medium leading-tight sm:text-5xl">
            Come travel the <em className="italic text-sand">slow</em> way with us
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/packages" className="rounded-full bg-clay px-8 py-4 font-semibold text-cream transition-colors hover:bg-clay-dark">
              {t('home.explorePackages')}
            </Link>
            <Link
              to="/enquiry"
              className="rounded-full border border-cream/50 px-8 py-4 font-semibold text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink"
            >
              {t('nav.planMyTrip')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
