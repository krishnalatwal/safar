import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { formatMoney } from '../data/travel.js';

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
 * Site-wide UI state: display currency (INR/USD) and the wishlist
 * (saved package slugs). Both persist in localStorage.
 */
export function StoreProvider({ children }) {
  const [currency, setCurrency] = useState(() =>
    readJSON('safar-currency', 'INR') === 'USD' ? 'USD' : 'INR'
  );
  const [wishlist, setWishlist] = useState(() => {
    const saved = readJSON('safar-wishlist', []);
    return Array.isArray(saved) ? saved.filter((s) => typeof s === 'string') : [];
  });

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
    }),
    [currency, wishlist, toggleSaved]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
