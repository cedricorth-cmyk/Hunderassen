import { useState } from 'react';
import { namen } from '../data/namen';
import { mische } from '../lib/quiz';
import { useStored } from '../lib/useStored';

type Art = keyof typeof namen | 'alle';

export default function Namen() {
  const [art, setArt] = useState<Art>('alle');
  const [vorschlaege, setVorschlaege] = useState<string[]>([]);
  const [raw, setRaw] = useStored('namen');
  const favoriten = raw ? raw.split(',') : [];
  const umschalten = (n: string) => setRaw((favoriten.includes(n) ? favoriten.filter((x) => x !== n) : [...favoriten, n]).join(','));
  const liste = (items: string[]) => (
    <ul className="chips">
      {items.map((n) => (
        <li key={n}>
          <button type="button" className="zweit" aria-pressed={favoriten.includes(n)} onClick={() => umschalten(n)}>
            {favoriten.includes(n) ? '♥' : '♡'} {n}
          </button>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      <h1>Hundenamen-Generator</h1>
      <div className="filter">
        <label>
          Für wen?
          <select value={art} onChange={(e) => setArt(e.target.value as Art)}>
            <option value="alle">egal</option>
            <option value="ruede">Rüde</option>
            <option value="huendin">Hündin</option>
          </select>
        </label>
        <button type="button" onClick={() => setVorschlaege(mische(art === 'alle' ? [...namen.ruede, ...namen.huendin] : namen[art], Math.random).slice(0, 6))}>
          Namen vorschlagen
        </button>
      </div>
      <div aria-live="polite">{vorschlaege.length > 0 && liste(vorschlaege)}</div>
      <h2>Deine Lieblingsnamen</h2>
      {favoriten.length ? liste(favoriten) : <p>Tippe auf einen Vorschlag, um ihn zu merken.</p>}
    </>
  );
}
