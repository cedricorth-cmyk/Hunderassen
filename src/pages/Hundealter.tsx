import { useState } from 'react';
import { menschenjahre } from '../lib/rechner';
import { q } from '../data/ratgeber';
import { Quellen } from '../components/Quellenliste';

export default function Hundealter() {
  const [wert, setWert] = useState('3');
  const alter = Number(wert);
  const gueltig = alter >= 1 && alter <= 25;
  return (
    <>
      <h1>Hundealter-Rechner</h1>
      <label className="feld">
        Alter des Hundes in Jahren
        <input type="number" min="1" max="25" step="0.5" value={wert} onChange={(e) => setWert(e.target.value)} />
      </label>
      <p className="gross" aria-live="polite">
        {gueltig ? `Entspricht etwa ${Math.round(menschenjahre(alter))} Menschenjahren.` : 'Bitte ein Alter zwischen 1 und 25 Jahren eingeben.'}
      </p>
      <p>
        Formel: 16 · ln(Hundejahre) + 31. Hunde altern also anfangs sehr schnell und später langsamer – „mal sieben“ stimmt nicht.
      </p>
      <p className="hinweis">Die Formel wurde an Labrador Retrievern aus Veränderungen am Erbgut abgeleitet. Für andere Rassen und Größen ist sie nur ein grober Anhaltspunkt.</p>
      <Quellen liste={[q.alter]} />
    </>
  );
}
