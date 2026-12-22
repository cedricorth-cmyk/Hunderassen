import { describe, expect, it } from 'vitest';
import { breeds } from '../src/lib/breeds';
import { kosten, menschenjahre } from '../src/lib/rechner';
import { erzeugeMemory } from '../src/lib/memory';
import { index, suche } from '../src/lib/suche';
import { ratgeber } from '../src/data/ratgeber';
import { namen } from '../src/data/namen';
import { hinweise } from '../src/lib/passtest';

describe('Rechner', () => {
  it('rechnet das Hundealter nach Wang et al.', () => {
    expect(menschenjahre(1)).toBe(31);
    expect(Math.round(menschenjahre(4))).toBe(53);
  });
  it('rechnet die Kostenspanne nach', () => {
    expect(kosten(0)).toEqual([530, 1270]);
    expect(kosten(14)).toEqual([17330, 20170]);
    expect(kosten(1, 10, 0)).toEqual([230 + 1320, 720 + 1470]);
  });
});

describe('Memory und Namen', () => {
  it('enthält jedes Foto genau zweimal', () => {
    const karten = erzeugeMemory(breeds, 4);
    const anzahl = new Map<string, number>();
    for (const k of karten) anzahl.set(k.id, (anzahl.get(k.id) ?? 0) + 1);
    expect(karten).toHaveLength(8);
    expect([...anzahl.values()]).toEqual([2, 2, 2, 2]);
    for (const k of karten) expect(k.bild).toBeTruthy();
  });
  it('hat keine doppelten Namen', () => {
    const alle = [...namen.ruede, ...namen.huendin];
    expect(new Set(alle).size).toBe(alle.length);
  });
});

describe('Ratgeber und Suche', () => {
  it('nennt je Ratgeber Quellen; Erste Hilfe mit Tierarzthinweis', () => {
    for (const r of ratgeber) expect(r.quellen.length).toBeGreaterThan(0);
    expect(ratgeber.find((r) => r.pfad === '/erste-hilfe')?.tierarzt).toBe(true);
  });
  it('findet Rassen, Ratgeber und Futter', () => {
    expect(suche('beagle')[0]?.pfad).toBe('/rassen/beagle');
    expect(suche('hitzschlag').map((e) => e.pfad)).toContain('/erste-hilfe');
    expect(suche('rosinen').map((e) => e.pfad)).toContain('/futter');
    expect(suche('  ')).toEqual([]);
    expect(suche('qqqxyz')).toEqual([]);
  });
  it('hat eindeutige Schlüssel', () => expect(new Set(index.map((e) => `${e.pfad}-${e.titel}`)).size).toBe(index.length));
  it('warnt bei Rassen mit Auflagen', () => {
    const b = breeds.find((x) => x.id === 'bullterrier');
    expect(b && hinweise(b, { wohnen: 'garten', zeit: 'viel', erfahrung: 'viel', kinder: 'keine', allergie: 'nein', groesse: 'egal' }).join()).toContain('Auflagen');
  });
});
