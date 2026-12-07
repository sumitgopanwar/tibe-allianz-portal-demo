import { useState, useEffect } from 'react';

export function useSafePersistentState(key, fallback) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw || raw === 'undefined' || raw === 'null') return fallback;
      const parsed = JSON.parse(raw);
      if (Array.isArray(fallback)) {
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
      }
      if (typeof fallback === 'object' && fallback !== null) {
        return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed) ? parsed : fallback;
      }
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      if (state !== undefined && state !== null) {
        localStorage.setItem(key, JSON.stringify(state));
      }
    } catch {
      // ignore storage errors
    }
  }, [key, state]);

  return [state, setState];
}
