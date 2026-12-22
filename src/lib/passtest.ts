import type { Breed, Groesse } from './breeds';

export interface Angaben {
  wohnen: 'wohnung' | 'haus' | 'garten';
  zeit: 'wenig' | 'mittel' | 'viel';
  erfahrung: 'keine' | 'etwas' | 'viel';
  kinder: 'keine' | 'klein' | 'gross';
  allergie: 'nein' | 'ja';
  groesse: Groesse | 'egal';
}

export const passFragen: { key: keyof Angaben; frage: string; optionen: [string, string][] }[] = [
  { key: 'wohnen', frage: 'Wie wohnst du?', optionen: [['wohnung', 'Wohnung'], ['haus', 'Haus ohne Garten'], ['garten', 'Haus mit Garten']] },
  { key: 'zeit', frage: 'Wie viel Zeit hast du täglich für Bewegung und Beschäftigung?', optionen: [['wenig', 'Unter 1 Stunde'], ['mittel', '1 bis 2 Stunden'], ['viel', 'Mehr als 2 Stunden']] },
  { key: 'erfahrung', frage: 'Wie viel Erfahrung hast du mit Hunden?', optionen: [['keine', 'Keine'], ['etwas', 'Etwas'], ['viel', 'Viel']] },
  { key: 'kinder', frage: 'Leben Kinder bei dir?', optionen: [['keine', 'Nein'], ['klein', 'Ja, unter 8 Jahren'], ['gross', 'Ja, ab 8 Jahren']] },
  { key: 'allergie', frage: 'Gibt es im Haushalt eine Hundeallergie?', optionen: [['nein', 'Nein'], ['ja', 'Ja']] },
  { key: 'groesse', frage: 'Welche Größe wünschst du dir?', optionen: [['egal', 'Egal'], ['klein', 'Klein'], ['mittel', 'Mittel'], ['gross', 'Groß']] },
];

export interface Treffer {
  rasse: Breed;
  punkte: number;
  hinweise: string[];
}

export function bewerte(b: Breed, a: Angaben): number {
  const w = b.werte;
  let p = 100;
  if (a.wohnen === 'wohnung') p -= (5 - w.wohnung) * 8;
  if (a.wohnen === 'haus') p -= (5 - w.wohnung) * 3;
  const soll = { wenig: 2, mittel: 3, viel: 5 }[a.zeit];
  p -= Math.max(0, w.energie - soll) * 14 + Math.max(0, soll - w.energie) * 5;
  if (a.erfahrung === 'keine') p -= (5 - w.anfaenger) * 9;
  if (a.erfahrung === 'etwas') p -= (5 - w.anfaenger) * 4;
  if (a.kinder === 'klein') p -= (5 - w.familie) * 10 + (b.groesse === 'gross' ? 8 : 0);
  if (a.kinder === 'gross') p -= (5 - w.familie) * 6;
  if (a.allergie === 'ja') p -= (w.haaren - 1) * 40;
  return p;
}

export function hinweise(b: Breed, a: Angaben): string[] {
  const w = b.werte;
  const h: string[] = [];
  if (a.allergie === 'ja') h.push('Kein Hund ist allergiefrei. Vor der Anschaffung ärztlich abklären und die Rasse persönlich kennenlernen.');
  if (a.zeit === 'wenig') h.push('Unter einer Stunde am Tag ist für jeden Hund knapp. Überlege ehrlich, ob jetzt der richtige Zeitpunkt ist.');
  if (w.energie > { wenig: 2, mittel: 3, viel: 5 }[a.zeit]) h.push('Diese Rasse braucht mehr Beschäftigung, als du angegeben hast.');
  if (a.wohnen === 'wohnung' && w.wohnung <= 2) h.push('In einer Wohnung nur eingeschränkt gut aufgehoben.');
  if (a.erfahrung === 'keine' && w.anfaenger <= 2) h.push('Für Anfänger anspruchsvoll – Hundeschule dringend empfohlen.');
  if (a.kinder === 'klein') h.push('Kinder und Hund nie unbeaufsichtigt lassen.');
  if (b.auflagen) h.push('Je nach Wohnort gelten Auflagen oder Verbote – vorher bei der Gemeinde erkundigen.');
  if (b.gesundheit.some((g) => /brachy|kurzen Kopf/i.test(g))) h.push('Kurzköpfige Rasse: Atemprobleme möglich. Auf verantwortungsvolle Zucht achten.');
  if (w.pflege >= 4) h.push('Hoher Aufwand für die Fellpflege.');
  if (b.lebenserwartung.median !== null && b.lebenserwartung.median < 10.5) h.push('Vergleichsweise kurze Lebenserwartung.');
  if (b.gesundheit.length) h.push(`Bekannte Gesundheitsthemen: ${b.gesundheit.join(', ')}.`);
  return h;
}

export function top3(liste: Breed[], a: Angaben): Treffer[] {
  // Die Wunschgröße ist eine feste Vorgabe, keine Gewichtung.
  return liste
    .filter((b) => a.groesse === 'egal' || b.groesse === a.groesse)
    .map((rasse) => ({ rasse, punkte: bewerte(rasse, a), hinweise: hinweise(rasse, a) }))
    .sort((x, y) => y.punkte - x.punkte || x.rasse.name.localeCompare(y.rasse.name, 'de'))
    .slice(0, 3);
}
