import { useEffect, useState } from 'react';

export const SUGGESTED_ROTATION_MS = 30_000;
export const SUGGESTED_SET_SIZE = 10;

export function chooseSuggestedSet(total: number, previous: readonly number[] = [], random = Math.random): number[] {
  const indices = Array.from({ length: total }, (_, index) => index);
  const previousSet = new Set(previous);
  const available = indices.filter(index => !previousSet.has(index));
  const pool = available.length >= Math.min(total, SUGGESTED_SET_SIZE) ? available : indices;
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const current = pool[i];
    const other = pool[j];
    if (current === undefined || other === undefined) continue;
    pool[i] = other;
    pool[j] = current;
  }
  return pool.slice(0, SUGGESTED_SET_SIZE);
}

export function useSuggestedRotation(total: number) {
  // Stable first render for SSR; fresh randomness starts after hydration.
  const [visible, setVisible] = useState(() => Array.from({ length: Math.min(total, SUGGESTED_SET_SIZE) }, (_, i) => i));
  useEffect(() => {
    setVisible(chooseSuggestedSet(total));
    const timer = window.setInterval(() => {
      setVisible(previous => chooseSuggestedSet(total, previous));
    }, SUGGESTED_ROTATION_MS);
    return () => window.clearInterval(timer);
  }, [total]);
  return visible;
}