import type { Breed } from './breeds';
import { mische } from './quiz';

/** Jede Rasse mit Foto genau zweimal, gemischt. */
export function erzeugeMemory(liste: Breed[], paare: number, zufall: () => number = Math.random): Breed[] {
  const auswahl = mische(liste.filter((b) => b.bild), zufall).slice(0, paare);
  return mische([...auswahl, ...auswahl], zufall);
}
