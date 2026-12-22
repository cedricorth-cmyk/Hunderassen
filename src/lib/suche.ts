import { breeds, normalisiere } from './breeds';
import { kinderRegeln, ratgeber } from '../data/ratgeber';
import { futter } from '../data/futter';
import { timeline } from '../data/timeline';

export interface Eintrag {
  titel: string;
  pfad: string;
  art: string;
  text: string;
}

export const index: Eintrag[] = [
  ...breeds.map((b) => ({ titel: b.name, pfad: `/rassen/${b.id}`, art: 'Rasse', text: [b.land, b.herkunft, b.aufgabe, b.charakter, b.mag.join(' '), b.gesundheit.join(' ')].join(' ') })),
  ...ratgeber.map((r) => ({ titel: r.titel, pfad: r.pfad, art: 'Ratgeber', text: [r.einleitung, ...r.abschnitte.flatMap((a) => [a.titel, ...a.punkte])].join(' ') })),
  ...futter.map((f) => ({ titel: f.name, pfad: '/futter', art: 'Giftiges Futter', text: f.text })),
  ...timeline.map((t) => ({ titel: t.titel, pfad: '/geschichte', art: 'Geschichte', text: `${t.zeit} ${t.text}` })),
  { titel: 'Hundealter-Rechner', pfad: '/hundealter', art: 'Werkzeug', text: 'Alter in Menschenjahre umrechnen' },
  { titel: 'Kosten-Rechner', pfad: '/kosten', art: 'Werkzeug', text: 'Was kostet ein Hund Anschaffung Steuer Versicherung Futter' },
  { titel: 'Hundenamen', pfad: '/namen', art: 'Werkzeug', text: 'Namen Generator für Rüde und Hündin' },
  { titel: 'Kinder-Ecke', pfad: '/kinder', art: 'Spiel', text: `Memory ${kinderRegeln.join(' ')}` },
];

/** Alle Suchwörter müssen vorkommen; Treffer im Titel zuerst. */
export function suche(anfrage: string): Eintrag[] {
  const woerter = normalisiere(anfrage).split(/\s+/).filter(Boolean);
  if (!woerter.length) return [];
  const inTitel = (e: Eintrag) => woerter.every((w) => normalisiere(e.titel).includes(w));
  return index.filter((e) => woerter.every((w) => normalisiere(`${e.titel} ${e.text}`).includes(w))).sort((a, b) => Number(inTitel(b)) - Number(inTitel(a)));
}
