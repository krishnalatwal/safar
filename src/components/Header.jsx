import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/packages', label: 'Packages' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const onHero = location.pathname === '/' && !scrolled;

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

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-opacity hover:opacity-70 ${isActive ? 'underline underline-offset-8 decoration-clay decoration-2' : ''}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/enquiry"
            className="rounded-full bg-clay px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-clay-dark"
          >
            Plan my trip
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center md:hidden"
        >
          <span className="relative block h-4 w-6">
            <span className={`absolute left-0 top-0 h-0.5 w-full bg-current transition-transform ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`absolute left-0 top-[7px] h-0.5 w-full bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 top-[14px] h-0.5 w-full bg-current transition-transform ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav className="border-t border-ink/10 bg-cream px-5 pb-6 pt-2 text-ink md:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className="block py-3 font-display text-2xl">
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/enquiry"
            className="mt-3 block rounded-full bg-clay px-5 py-3 text-center font-semibold text-cream"
          >
            Plan my trip
          </Link>
        </nav>
      )}
    </header>
  );
}
