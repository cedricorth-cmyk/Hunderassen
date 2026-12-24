import data from '../data/breeds.json';

export type Groesse = 'klein' | 'mittel' | 'gross';
export type Wert = 'energie' | 'pflege' | 'familie' | 'anfaenger' | 'wohnung' | 'haaren' | 'wachsamkeit';

export interface Breed {
  id: string;
  name: string;
  groesse: Groesse;
  fci: number | null;
  land: string;
  lebenserwartung: { median: number | null; ci: string | null; studienname: string | null };
  werte: Record<Wert, number>;
  herkunft: string;
  aufgabe: string;
  charakter: string;
  mag: string[];
  magNicht: string[];
  pflege: string;
  bewegung: string;
  gesundheit: string[];
  quelle: { titel: string; url: string };
  /** Auflagen oder Verbote für die Haltung möglich */
  auflagen?: boolean;
  /** CSS object-position, damit beim Zuschnitt der Kopf sichtbar bleibt */
  fokus?: string;
  bild: { author: string; license: string; licenseUrl: string; source: string } | null;
}

export const breeds = data as Breed[];
export const byId = (id: string | undefined) => breeds.find((b) => b.id === id);

export const groesseText: Record<Groesse, string> = { klein: 'klein', mittel: 'mittelgroß', gross: 'groß' };

export const werteText: Record<Wert, string> = {
  energie: 'Energie',
  pflege: 'Fellpflege-Aufwand',
  familie: 'Familienfreundlich',
  anfaenger: 'Für Anfänger',
  wohnung: 'Wohnungstauglich',
  haaren: 'Haaren',
  wachsamkeit: 'Wachsamkeit',
};

/** Foto, sonst eigene Zeichnung */
export const bildUrl = (b: Breed) => `./images/${b.bild ? `${b.id}.webp` : `zeichnungen/${b.id}.svg`}`;

export const lebensText = (b: Breed) =>
  b.lebenserwartung.median === null
    ? 'keine belegte Angabe'
    : `${b.lebenserwartung.median.toLocaleString('de-DE')} Jahre`;

export interface Filter {
  suche: string;
  groesse: Groesse | '';
  energie: '' | 'ruhig' | 'mittel' | 'hoch';
  pflegeleicht: boolean;
  familie: boolean;
  anfaenger: boolean;
}

export const leererFilter: Filter = { suche: '', groesse: '', energie: '', pflegeleicht: false, familie: false, anfaenger: false };

/** Kleinschreibung ohne Umlaut-Unterschiede, damit „schaefer“ auch „Schäfer“ findet. */
export const normalisiere = (s: string) =>
  s.toLowerCase().replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue').replaceAll('ß', 'ss').trim();

export function filtere(liste: Breed[], f: Filter): Breed[] {
  const q = normalisiere(f.suche);
  return liste.filter((b) => {
    const e = b.werte.energie;
    return (
      (!q || normalisiere(`${b.name} ${b.land}`).includes(q)) &&
      (!f.groesse || b.groesse === f.groesse) &&
      (!f.energie || (f.energie === 'ruhig' ? e <= 2 : f.energie === 'mittel' ? e === 3 : e >= 4)) &&
      (!f.pflegeleicht || b.werte.pflege <= 2) &&
      (!f.familie || b.werte.familie >= 4) &&
      (!f.anfaenger || b.werte.anfaenger >= 4)
    );
  });
}

export function rasseDesTages(datum: Date): Breed {
  const tag = Math.floor(Date.UTC(datum.getFullYear(), datum.getMonth(), datum.getDate()) / 86_400_000);
  return breeds[tag % breeds.length] as Breed;
}
