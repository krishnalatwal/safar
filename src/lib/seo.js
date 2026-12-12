import { useEffect } from 'react';

/**
 * Per-page SEO (Phase 4): sets document title, meta description and
 * Open Graph tags. Restores nothing on unmount — the next page sets its
 * own, and index.html carries the defaults for first paint/crawlers.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    if (title) document.title = title;
    const setMeta = (selector, attr, value) => {
      if (!value) return;
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [name, val] = selector.match(/\[(.+?)="(.+?)"\]/).slice(1);
        el.setAttribute(name, val);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
  }, [title, description]);
}
