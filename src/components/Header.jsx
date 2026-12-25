import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useStore } from '../lib/store.jsx';
import { useAuth } from '../lib/auth.jsx';

const links = [
  { to: '/', labelKey: 'nav.home' },
  { to: '/destinations', labelKey: 'nav.destinations' },
  { to: '/packages', labelKey: 'nav.packages' },
  { to: '/stories', labelKey: 'nav.stories' },
];

// Extra pages shown in the mobile menu (footer carries them on desktop).
const moreLinks = [
  { to: '/about', labelKey: 'nav.about' },
  { to: '/gallery', labelKey: 'nav.gallery' },
  { to: '/faq', labelKey: 'nav.faq' },
];

/** INR / USD switch. USD uses a fixed demo rate (see data/travel.js). */
function CurrencyToggle({ onHero }) {
  const { currency, setCurrency } = useStore();
  const base = onHero ? 'border-cream/40 text-cream' : 'border-ink/15 text-ink';
  const active = onHero ? 'bg-cream text-ink' : 'bg-pine text-cream';
  const idle = onHero ? 'text-cream/75 hover:text-cream' : 'text-ink/60 hover:text-ink';
  return (
    <div
      className={`flex items-center rounded-full border p-0.5 text-xs font-bold ${base}`}
      role="group"
      aria-label="Display currency (USD at a demo rate)"
      title="Prices in INR, or USD at a demo rate of ₹84 = $1"
    >
      {[
        ['INR', '₹ INR'],
        ['USD', '$ USD'],
      ].map(([code, label]) => (
        <button
          key={code}
          type="button"
          onClick={() => setCurrency(code)}
          aria-pressed={currency === code}
          className={`rounded-full px-2.5 py-1 transition-colors ${currency === code ? active : idle}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/** EN / हिन्दी switch for UI strings (content stays English). */
function LangToggle({ onHero }) {
  const { lang, setLang, t } = useStore();
  const base = onHero ? 'border-cream/40 text-cream' : 'border-ink/15 text-ink';
  const active = onHero ? 'bg-cream text-ink' : 'bg-pine text-cream';
  const idle = onHero ? 'text-cream/75 hover:text-cream' : 'text-ink/60 hover:text-ink';
  return (
    <div
      className={`flex items-center rounded-full border p-0.5 text-xs font-bold ${base}`}
      role="group"
      aria-label={t('nav.language')}
    >
      {[
        ['en', 'EN'],
        ['hi', 'हिन्दी'],
      ].map(([code, label]) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-2.5 py-1 transition-colors ${lang === code ? active : idle}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/** Heart link to /saved with a count badge. */
function SavedLink({ onHero }) {
  const { wishlist, t } = useStore();
  const count = wishlist.length;
  return (
    <Link
      to="/saved"
      aria-label={`${t('nav.savedTrips')}${count ? ` (${count})` : ''}`}
      title={t('nav.savedTrips')}
      className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
        onHero ? 'text-cream hover:bg-cream/15' : 'text-ink hover:bg-sand'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill={count ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8z" />
      </svg>
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-clay px-1 text-[11px] font-bold text-cream">
          {count}
        </span>
      )}
    </Link>
  );
}

function AccountLink({ onHero }) {
  const { user, openSignIn } = useAuth();
  if (user) {
    return (
      <Link to="/my-trips" className={`rounded-full border px-4 py-2 text-sm font-semibold ${onHero ? 'border-cream/40 text-cream hover:bg-cream/15' : 'border-ink/15 text-ink hover:bg-sand'}`}>
        My Trips
      </Link>
    );
  }
  return (
    <button type="button" onClick={() => openSignIn('Sign in to Safar')}
      className={`rounded-full border px-4 py-2 text-sm font-semibold ${onHero ? 'border-cream/40 text-cream hover:bg-cream/15' : 'border-ink/15 text-ink hover:bg-sand'}`}>
      Sign in
    </button>
  );
}


function OverflowMenu({ onHero }) {
  const { user, openSignIn, signOut } = useAuth();
  const { wishlist, t } = useStore();
  const [open, setOpen] = useState(false);
  const item = 'flex w-full items-center justify-between px-5 py-2.5 text-left text-sm font-medium text-ink hover:bg-sand';
  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-label="More options" aria-expanded={open}
        className={`flex h-10 w-10 items-center justify-center rounded-full text-xl leading-none ${onHero ? 'text-cream hover:bg-cream/15' : 'text-ink hover:bg-sand'}`}>
        ⋯
      </button>
      {open && (
        <>
          <button type="button" aria-label="Close menu" className="fixed inset-0 z-40 cursor-default" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-ink/10 bg-cream py-2 shadow-xl">
            {user ? (
              <>
                <p className="truncate px-5 pb-2 pt-2 text-xs text-ink/50">{user.email}</p>
                <Link to="/my-trips" className={item} onClick={() => setOpen(false)}>My Trips</Link>
              </>
            ) : (
              <button type="button" className={item} onClick={() => { setOpen(false); openSignIn('Sign in to Safar'); }}>Sign in</button>
            )}
            <Link to="/saved" className={item} onClick={() => setOpen(false)}>
              <span>{t('nav.savedTrips')}</span>{wishlist.length > 0 && <span className="rounded-full bg-clay px-2 py-0.5 text-xs font-bold text-cream">{wishlist.length}</span>}
            </Link>
            <div className="my-2 border-t border-ink/10" />
            <div className="flex items-center justify-between px-5 py-2">
              <span className="text-sm font-medium text-ink">{t('nav.language')}</span><LangToggle onHero={false} />
            </div>
            <div className="flex items-center justify-between px-5 py-2">
              <span className="text-sm font-medium text-ink">{t('nav.pricesIn')}</span><CurrencyToggle onHero={false} />
            </div>
            <div className="my-2 border-t border-ink/10" />
            {moreLinks.map((l) => (
              <Link key={l.to} to={l.to} className={item} onClick={() => setOpen(false)}>{t(l.labelKey)}</Link>
            ))}
            {user && (
              <>
                <div className="my-2 border-t border-ink/10" />
                <button type="button" className={`${item} text-clay-dark`} onClick={() => { setOpen(false); signOut(); }}>Sign out</button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { wishlist, t } = useStore();
  const location = useLocation();
  const onHero = location.pathname === '/' && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const bar = onHero
    ? 'bg-transparent text-cream'
    : 'bg-cream/95 text-ink shadow-[0_1px_0_rgba(14,47,44,0.08)] backdrop-blur';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${bar}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-3xl font-semibold tracking-tight">Safar</span>
          <span className={`hidden text-[11px] font-medium uppercase tracking-[0.22em] sm:inline ${onHero ? 'text-cream/70' : 'text-ink/50'}`}>
            Travel Co.
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-opacity hover:opacity-70 ${isActive ? 'underline underline-offset-8 decoration-clay decoration-2' : ''}`
              }
            >
              {t(l.labelKey)}
            </NavLink>
          ))}
          <AccountLink onHero={onHero} />
          <OverflowMenu onHero={onHero} />
          <Link
            to="/enquiry"
            className="rounded-full bg-clay px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-clay-dark"
          >
            {t('nav.planMyTrip')}
          </Link>
        </nav>

        <div className="flex items-center gap-1 lg:hidden">
          <AccountLink onHero={onHero} />
          <OverflowMenu onHero={onHero} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center"
          >
            <span className="relative block h-4 w-6">
              <span className={`absolute left-0 top-0 h-0.5 w-full bg-current transition-transform ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
              <span className={`absolute left-0 top-[7px] h-0.5 w-full bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 top-[14px] h-0.5 w-full bg-current transition-transform ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-ink/10 bg-cream px-5 pb-6 pt-2 text-ink lg:hidden">
          {[...links, ...moreLinks].map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className="block py-3 font-display text-2xl">
              {t(l.labelKey)}
            </NavLink>
          ))}
          <NavLink to="/saved" className="block py-3 font-display text-2xl">
            {t('nav.savedTrips')}{wishlist.length ? ` (${wishlist.length})` : ''}
          </NavLink>
          <div className="flex items-center justify-between py-3">
            <span className="text-sm font-semibold text-ink/70">{t('nav.language')}</span>
            <LangToggle onHero={false} />
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-sm font-semibold text-ink/70">{t('nav.pricesIn')}</span>
            <CurrencyToggle onHero={false} />
          </div>
          <Link
            to="/enquiry"
            className="mt-3 block rounded-full bg-clay px-5 py-3 text-center font-semibold text-cream"
          >
            {t('nav.planMyTrip')}
          </Link>
        </nav>
      )}
    </header>
  );
}
