import { useState } from 'react';
import { kosten, kostenwerte } from '../lib/rechner';
import { q } from '../data/ratgeber';
import { Quellen } from '../components/Quellenliste';

const euro = (n: number) => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const spanne = (w: readonly number[]) => `${euro(w[0] as number)} bis ${euro(w[1] as number)}`;

export default function Kosten() {
  const [jahre, setJahre] = useState('14');
  const [extra, setExtra] = useState('0');
  const [preis, setPreis] = useState('');
  const n = Math.min(25, Math.max(0, Number(jahre) || 0));
  const [min, max] = kosten(n, Math.max(0, Number(extra) || 0), preis === '' ? undefined : Math.max(0, Number(preis) || 0));
  return (
    <>
      <h1>Kosten-Rechner</h1>
      <div className="filter">
        <label>
          Jahre mit Hund
          <input type="number" min="1" max="25" value={jahre} onChange={(e) => setJahre(e.target.value)} />
        </label>
        <label>
          Eigener Anschaffungspreis in € (leer = Tierheim)
          <input type="number" min="0" value={preis} onChange={(e) => setPreis(e.target.value)} />
        </label>
        <label>
          Deine Zusatzkosten pro Monat in € (z. B. Hundeschule)
          <input type="number" min="0" value={extra} onChange={(e) => setExtra(e.target.value)} />
        </label>
      </div>
      <p className="gross" aria-live="polite">
        Schätzung für {n} Jahre: {spanne([min, max])}
      </p>
      <h2>Verwendete Werte (Schätzung, Stand: Abruf Dezember 2026)</h2>
      <ul>
        <li>Anschaffung aus dem Tierheim: {spanne(kostenwerte.anschaffungTierheim)}</li>
        <li>Erstausstattung: {spanne(kostenwerte.erstausstattung)}</li>
        <li>Pro Jahr (Steuer, Haftpflicht, Futter, Impfungen, Entwurmung, ggf. Krankenversicherung): {spanne(kostenwerte.jaehrlich)}</li>
      </ul>
      <p className="hinweis">Tierarztbehandlungen und Medikamente sind nicht enthalten und können sehr teuer werden. Größe, Rasse und Wohnort verändern die Kosten stark.</p>
      <Quellen liste={[q.tierschutzbund]} />
    </>
  );
}
