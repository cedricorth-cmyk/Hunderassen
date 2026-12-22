import { Link, useSearchParams } from 'react-router-dom';
import { suche } from '../lib/suche';

export default function Suche() {
  const [params, setParams] = useSearchParams();
  const anfrage = params.get('q') ?? '';
  const treffer = suche(anfrage);
  return (
    <>
      <h1>Suche</h1>
      <label className="feld">
        Rassen, Ratgeber und mehr durchsuchen
        <input type="search" value={anfrage} onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })} />
      </label>
      <p aria-live="polite">{anfrage.trim() ? `${treffer.length} Treffer` : ''}</p>
      <ul className="suchtreffer">
        {treffer.map((t) => (
          <li key={`${t.pfad}-${t.titel}`}>
            <Link to={t.pfad}>{t.titel}</Link> <span>{t.art}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
