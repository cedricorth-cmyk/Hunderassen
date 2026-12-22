import { useCallback, useSyncExternalStore } from 'react';

const listener = new Set<() => void>();
const memory = new Map<string, string>();

function lies(key: string): string {
  try {
    return localStorage.getItem(key) ?? memory.get(key) ?? '';
  } catch {
    return memory.get(key) ?? '';
  }
}

function subscribe(l: () => void) {
  listener.add(l);
  window.addEventListener('storage', l);
  return () => {
    listener.delete(l);
    window.removeEventListener('storage', l);
  };
}

/** Zeichenkette in localStorage; funktioniert auch, wenn der Speicher gesperrt ist. */
export function useStored(key: string): [string, (v: string) => void] {
  const value = useSyncExternalStore(subscribe, () => lies(key));
  const set = useCallback(
    (v: string) => {
      memory.set(key, v);
      try {
        localStorage.setItem(key, v);
      } catch {
        /* Speicher gesperrt: nur für diese Sitzung merken */
      }
      listener.forEach((l) => l());
    },
    [key],
  );
  return [value, set];
}

export function useFavoriten() {
  const [raw, set] = useStored('favoriten');
  const ids = raw ? raw.split(',') : [];
  return { ids, umschalten: (id: string) => set((ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]).join(',')) };
}
