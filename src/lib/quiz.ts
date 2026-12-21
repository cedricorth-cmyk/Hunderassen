import type { Breed } from './breeds';

export interface QuizFrage {
  frage: string;
  bild?: Breed;
  antworten: string[];
  richtig: number;
}

export function mische<T>(liste: readonly T[], zufall: () => number): T[] {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(zufall() * (i + 1));
    [a[i], a[j]] = [a[j] as T, a[i] as T];
  }
  return a;
}

/** Nur Aufgaben, die unter den Rassen klar zu genau einer gehören. */
export const eindeutigeAufgabe = ['beagle', 'dackel', 'dalmatiner', 'bernhardiner', 'mops', 'rottweiler', 'yorkshire-terrier'];

/** Land ohne Zusatz wie „(Schottland)“; null, wenn die Herkunft mehrere Antworten zuließe. */
export function quizLand(b: Breed): string | null {
  if (/\/|Ursprung|Mittelmeer|Vorfahren|laut/.test(b.land)) return null;
  return b.land.replace(/\s*\(.*\)$/, '');
}

type Art = 'bild' | 'aufgabe' | 'land';

const moeglich = (b: Breed): Art[] => [
  ...(b.bild ? (['bild'] as const) : []),
  ...(eindeutigeAufgabe.includes(b.id) ? (['aufgabe'] as const) : []),
  ...(quizLand(b) ? (['land'] as const) : []),
];

export function erzeugeQuiz(liste: Breed[], zufall: () => number = Math.random, anzahl = 10): QuizFrage[] {
  const laender = [...new Set(liste.map(quizLand).filter((l): l is string => !!l))];
  return mische(liste, zufall)
    .filter((b) => moeglich(b).length > 0)
    .slice(0, anzahl)
    .map((b, i) => {
      const arten = moeglich(b);
      const art = arten[i % arten.length] as Art;
      const richtig = art === 'land' ? (quizLand(b) as string) : b.name;
      const pool = art === 'land' ? laender : liste.map((x) => x.name);
      const antworten = mische([richtig, ...mische(pool.filter((v) => v !== richtig), zufall).slice(0, 3)], zufall);
      return {
        frage:
          art === 'bild' ? 'Welche Rasse ist auf dem Bild?' : art === 'land' ? `Woher stammt die Rasse ${b.name}?` : `Zu welcher Rasse passt diese Aufgabe: „${b.aufgabe}“`,
        bild: art === 'bild' ? b : undefined,
        antworten,
        richtig: antworten.indexOf(richtig),
      };
    });
}
