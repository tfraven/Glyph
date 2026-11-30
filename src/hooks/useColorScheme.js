import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'color-scheme';

function getSystemIsDark() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function getStoredScheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function applyMetaScheme(storedValue) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', storedValue ?? 'light dark');
  }
}

/**
 * Two-state developer color scheme hook:
 * - Stored state is either null (follow system: `light dark`) or literal `'light'` / `'dark'`.
 * - Never retroactively deletes a stored override when the OS theme changes to match it.
 * - Syncs across tabs via the `storage` event and reacts to OS `prefers-color-scheme` changes.
 */
export function useColorScheme() {
  const [storedScheme, setStoredScheme] = useState(() => getStoredScheme());
  const [systemIsDark, setSystemIsDark] = useState(() => getSystemIsDark());

  const resolvedScheme = storedScheme ?? (systemIsDark ? 'dark' : 'light');

  useEffect(() => {
    applyMetaScheme(storedScheme);
  }, [storedScheme]);

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (event) => {
      setSystemIsDark(event.matches);
    };
    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, []);

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      const next = getStoredScheme();
      setStoredScheme(next);
      applyMetaScheme(next);
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleScheme = useCallback(() => {
    const currentSystem = getSystemIsDark() ? 'dark' : 'light';
    const currentRendered = storedScheme ?? currentSystem;
    const target = currentRendered === 'dark' ? 'light' : 'dark';

    // If the target matches the current system preference, revert to System default
    // instead of pinning the scheme unnecessarily.
    const nextStored = target === currentSystem ? null : target;

    try {
      if (nextStored === null) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, nextStored);
      }
    } catch {
      // Ignore storage errors when site data is restricted; still apply in memory.
    }

    setStoredScheme(nextStored);
    applyMetaScheme(nextStored);
  }, [storedScheme]);

  return {
    storedScheme,
    resolvedScheme,
    isSystemDefault: storedScheme === null,
    toggleScheme,
  };
}
