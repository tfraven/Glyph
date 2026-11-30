import { useCallback, useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

const ROUTE_TITLES = {
  '/': `${SITE_CONFIG.brand.name} — ${SITE_CONFIG.brand.tagline}`,
  '/projects': `Projects | ${SITE_CONFIG.brand.name}`,
  '/contact': `Contact | ${SITE_CONFIG.brand.name}`,
  '/privacy': `Privacy Policy | ${SITE_CONFIG.brand.name}`,
  '/terms': `Terms of Service | ${SITE_CONFIG.brand.name}`,
};

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return ROUTE_TITLES[trimmed] ? trimmed : '/';
}

export function useSpaRouter() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    document.title = ROUTE_TITLES[path] ?? ROUTE_TITLES['/'];
  }, [path]);

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    const [rawPath, hash] = to.split('#');
    const nextPath = normalizePath(rawPath || '/');

    if (window.location.pathname !== nextPath || hash) {
      const targetUrl = hash ? `${nextPath}#${hash}` : nextPath;
      window.history.pushState({}, '', targetUrl);
    }

    setPath(nextPath);

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'auto' });
        }
      });
    } else if (!options.preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { path, navigate };
}
