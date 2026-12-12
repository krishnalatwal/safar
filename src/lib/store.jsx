import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { formatMoney, packages as staticPackages } from '../data/travel.js';
import { fetchDbPackages, supabaseConfigured } from './supabase.js';
import { strings } from './i18n.js';

const StoreContext = createContext(null);

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Merge DB packages over the static ones. DB rows win for the editable
 * fields (title, price, itinerary, …); traveller reviews stay static
 * (they are not in the DB), and tags fall back to static if the DB row
 * has none. Packages that exist only in the DB are included as-is.
 */
function mergeDbPackages(dbPackages) {
  return dbPackages.map((dbPkg) => {
    const local = staticPackages.find((p) => p.slug === dbPkg.slug);
    return {
      ...dbPkg,
      tags: dbPkg.tags?.length ? dbPkg.tags : local?.tags || [],
      reviews: local?.reviews || [],
    };
  });
}

/**
 * Site-wide state: display currency (INR/USD), the wishlist (saved
 * package slugs), and the package catalogue. Currency + wishlist persist
 * in localStorage. Packages start as the static data and, when Supabase
 * is connected, refresh from the DB (static data stays as fallback).
 */
export function StoreProvider({ children }) {
  const [currency, setCurrency] = useState(() =>
    readJSON('safar-currency', 'INR') === 'USD' ? 'USD' : 'INR'
  );
  const [wishlist, setWishlist] = useState(() => {
    const saved = readJSON('safar-wishlist', []);
    return Array.isArray(saved) ? saved.filter((s) => typeof s === 'string') : [];
  });
  const [packages, setPackages] = useState(staticPackages);
  const [lang, setLang] = useState(() =>
    readJSON('safar-lang', 'en') === 'hi' ? 'hi' : 'en'
  );

  useEffect(() => {
    try {
      localStorage.setItem('safar-currency', JSON.stringify(currency));
    } catch {
      /* private mode — currency just won't persist */
    }
  }, [currency]);

  useEffect(() => {
    try {
      localStorage.setItem('safar-wishlist', JSON.stringify(wishlist));
    } catch {
      /* private mode — wishlist just won't persist */
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('safar-lang', JSON.stringify(lang));
    } catch {
      /* private mode — language just won't persist */
    }
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  }, [lang]);

  // Phase 3: when Supabase is connected, load packages from the DB.
  // Any failure leaves the static catalogue untouched.
  useEffect(() => {
    if (!supabaseConfigured) return;
    let cancelled = false;
    fetchDbPackages().then((dbPackages) => {
      if (!cancelled && dbPackages?.length) setPackages(mergeDbPackages(dbPackages));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleSaved = useCallback((slug) => {
    setWishlist((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug]));
  }, []);

  const value = useMemo(
    () => ({
      currency,
      setCurrency,
      wishlist,
      toggleSaved,
      isSaved: (slug) => wishlist.includes(slug),
      /** Format an INR amount in the chosen display currency. */
      money: (inr) => formatMoney(inr, currency),
      /** Package catalogue (static, or DB-backed when Supabase is on). */
      packages,
      findPackage: (slug) => packages.find((p) => p.slug === slug),
      /** UI language: 'en' | 'hi' (Phase 4). Content stays English. */
      lang,
      setLang,
      /** Translate a UI string key, filling {placeholders}. */
      t: (key, vars) => {
        let text = strings[lang]?.[key] ?? strings.en[key] ?? key;
        if (vars) {
          for (const [name, value] of Object.entries(vars)) {
            text = text.replaceAll(`{${name}}`, String(value));
          }
        }
        return text;
      },
    }),
    [currency, wishlist, toggleSaved, packages, lang]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
