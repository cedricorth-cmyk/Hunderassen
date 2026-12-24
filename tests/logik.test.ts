import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { breeds, filtere, leererFilter, rasseDesTages } from '../src/lib/breeds';
import { fragen, typen, werteAus } from '../src/lib/typtest';
import { passFragen, top3, type Angaben } from '../src/lib/passtest';
import { eindeutigeAufgabe, erzeugeQuiz, quizLand } from '../src/lib/quiz';

describe('Daten', () => {
  it('enthält mindestens 60 Rassen mit eindeutigen ids', () => {
    expect(breeds.length).toBeGreaterThanOrEqual(60);
    expect(new Set(breeds.map((b) => b.id)).size).toBe(breeds.length);
  });

  it.each(breeds)('$name ist vollständig', (b) => {
    for (const k of ['name', 'land', 'herkunft', 'aufgabe', 'charakter', 'pflege', 'bewegung'] as const) expect(b[k].length, k).toBeGreaterThanOrEqual(3); // „USA“ hat drei Zeichen
    expect(b.mag.length).toBeGreaterThan(0);
    expect(b.magNicht.length).toBeGreaterThan(0);
    expect(['klein', 'mittel', 'gross']).toContain(b.groesse);
    expect(Object.values(b.werte)).toHaveLength(7);
    for (const v of Object.values(b.werte)) expect([1, 2, 3, 4, 5]).toContain(v);
    // Der Hovawart kommt in der genutzten Studie nicht vor.
    if (b.id === 'hovawart') expect(b.lebenserwartung.median).toBeNull();
    else expect(b.lebenserwartung.median).toBeGreaterThan(5);
    expect(b.quelle.url).toMatch(/^https:\/\/de\.wikipedia\.org\/w\/index\.php\?oldid=\d+$/);
    if (!b.bild) expect(existsSync(`public/images/zeichnungen/${b.id}.svg`), b.id).toBe(true);
    if (b.bild) {
      expect(b.bild.license).toMatch(/^(CC0|CC BY|Public domain)/);
      expect(b.bild.author.length).toBeGreaterThan(0);
      expect(existsSync(`public/images/${b.id}.webp`)).toBe(true);
    }
  });
});

describe('Suche und Filter', () => {
  const namen = (f: Partial<typeof leererFilter>) => filtere(breeds, { ...leererFilter, ...f }).map((b) => b.name);

  it('ohne Filter kommt alles', () => expect(namen({})).toHaveLength(breeds.length));
  it('findet mit und ohne Umlaut', () => {
    expect(namen({ suche: 'schäfer' }).sort()).toEqual(['Belgischer Schäferhund', 'Deutscher Schäferhund']);
    expect(namen({ suche: 'SCHAEFER' })).toHaveLength(2);
  });
  it('findet nach Land', () => expect(namen({ suche: 'japan' }).sort()).toEqual(['Akita', 'Shiba']));
  it('liefert nichts bei Unsinn', () => expect(namen({ suche: 'xyz123' })).toEqual([]));
  it('kombiniert Filter korrekt', () => {
    const r = filtere(breeds, { ...leererFilter, groesse: 'klein', energie: 'hoch', familie: true });
    for (const b of r) expect(b.groesse === 'klein' && b.werte.energie >= 4 && b.werte.familie >= 4).toBe(true);
    const erwartet = breeds.filter((b) => b.groesse === 'klein' && b.werte.energie >= 4 && b.werte.familie >= 4);
    expect(r).toEqual(erwartet);
  });
});

describe('Typtest', () => {
  it('hat 10 Fragen und zu jedem Typ eine Rasse', () => {
    expect(fragen).toHaveLength(10);
    for (const t of typen) expect(breeds.some((b) => b.id === t.id)).toBe(true);
  });
  it('erreicht über alle Antwortkombinationen jedes Ergebnis', () => {
    const erreicht = new Set<string>();
    for (let n = 0; n < 4 ** 10; n++) {
      let rest = n;
      const wahl = Array.from({ length: 10 }, () => {
        const j = rest % 4;
        rest = Math.floor(rest / 4);
        return j;
      });
      erreicht.add(werteAus(wahl).id);
    }
    expect([...erreicht].sort()).toEqual(typen.map((t) => t.id).sort());
  }, 60_000);
  it('lehnt unvollständige Antworten ab', () => expect(() => werteAus([0])).toThrow());
});

function alleAngaben(): Angaben[] {
  return passFragen.reduce<Partial<Angaben>[]>((alle, f) => alle.flatMap((a) => f.optionen.map(([w]) => ({ ...a, [f.key]: w }))), [{}]) as Angaben[];
}

describe('Passtest', () => {
  const basis: Angaben = { wohnen: 'wohnung', zeit: 'mittel', erfahrung: 'keine', kinder: 'klein', allergie: 'nein', groesse: 'egal' };

  it('liefert für jede Kombination drei verschiedene Rassen mit passender Wunschgröße', () => {
    for (const a of alleAngaben()) {
      const t = top3(breeds, a);
      expect(new Set(t.map((x) => x.rasse.id)).size).toBe(3);
      if (a.groesse !== 'egal') for (const x of t) expect(x.rasse.groesse).toBe(a.groesse);
    }
  });
  it('weist bei Allergie ehrlich darauf hin und bevorzugt wenig haarende Rassen', () => {
    for (const t of top3(breeds, { ...basis, allergie: 'ja' })) {
      expect(t.rasse.werte.haaren).toBeLessThanOrEqual(2);
      expect(t.hinweise.join()).toContain('Kein Hund ist allergiefrei');
    }
  });
  it('empfiehlt bei wenig Zeit keine Hochenergie-Rasse', () => {
    for (const t of top3(breeds, { ...basis, zeit: 'wenig' })) expect(t.rasse.werte.energie).toBeLessThanOrEqual(3);
  });
});

describe('Quiz und Rasse des Tages', () => {
  it('erzeugt 10 Fragen mit genau einer richtigen Antwort', () => {
    for (let s = 1; s <= 200; s++) {
      let x = s;
      const zufall = () => (x = (x * 16807) % 2147483647) / 2147483647;
      const q = erzeugeQuiz(breeds, zufall);
      expect(q).toHaveLength(10);
      for (const f of q) {
        expect(new Set(f.antworten).size).toBe(4);
        expect(f.richtig).toBeGreaterThanOrEqual(0);
      }
    }
  });
  it('bietet keine überlappenden Länder-Antworten an', () => {
    const laender = breeds.map(quizLand).filter(Boolean);
    for (const l of laender) expect(l).not.toMatch(/[()/]/);
  });
  it('fragt nur nach Aufgaben, die keine andere Rasse wortgleich hat', () => {
    for (const id of eindeutigeAufgabe) {
      const b = breeds.find((x) => x.id === id);
      expect(breeds.filter((x) => x.aufgabe === b?.aufgabe)).toHaveLength(1);
    }
  });
  it('ist pro Tag stabil und wechselt täglich', () => {
    expect(rasseDesTages(new Date(2026, 0, 1, 1))).toBe(rasseDesTages(new Date(2026, 0, 1, 23)));
    expect(rasseDesTages(new Date(2026, 0, 1))).not.toBe(rasseDesTages(new Date(2026, 0, 2)));
  });
});
