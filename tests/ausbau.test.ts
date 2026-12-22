import { describe, expect, it } from 'vitest';
import { breeds } from '../src/lib/breeds';
import { ratgeber } from '../src/data/ratgeber';
import { hinweise } from '../src/lib/passtest';

describe('Ratgeber und Suche', () => {
  it('nennt je Ratgeber Quellen; Erste Hilfe mit Tierarzthinweis', () => {
    for (const r of ratgeber) expect(r.quellen.length).toBeGreaterThan(0);
    expect(ratgeber.find((r) => r.pfad === '/erste-hilfe')?.tierarzt).toBe(true);
  });
  it('warnt bei Rassen mit Auflagen', () => {
    const b = breeds.find((x) => x.id === 'bullterrier');
    expect(b && hinweise(b, { wohnen: 'garten', zeit: 'viel', erfahrung: 'viel', kinder: 'keine', allergie: 'nein', groesse: 'egal' }).join()).toContain('Auflagen');
  });
});
