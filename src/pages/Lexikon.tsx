import { useSearchParams } from 'react-router-dom';
import { breeds, filtere, leererFilter, type Filter } from '../lib/breeds';
import { Karte } from '../components/ui';

export default function Lexikon() {
  const [params, setParams] = useSearchParams();
  const f: Filter = {
    suche: params.get('suche') ?? '',
    groesse: (params.get('groesse') ?? '') as Filter['groesse'],
    energie: (params.get('energie') ?? '') as Filter['energie'],
    pflegeleicht: params.has('pflegeleicht'),
    familie: params.has('familie'),
    anfaenger: params.has('anfaenger'),
  };
  const setze = (neu: Partial<Filter>) => {
    const n = { ...f, ...neu };
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(n)) if (v) p.set(k, v === true ? '1' : v);
    setParams(p, { replace: true });
  };
  const liste = filtere(breeds, f);
  const haken: [keyof Filter & ('pflegeleicht' | 'familie' | 'anfaenger'), string][] = [
    ['pflegeleicht', 'Pflegeleichtes Fell'],
    ['familie', 'Familienfreundlich'],
    ['anfaenger', 'Für Anfänger'],
  ];

  return (
    <>
      <h1>Rassen-Lexikon</h1>
      <form className="filter" onSubmit={(e) => e.preventDefault()}>
        <label>
          Suche (Name oder Land)
          <input type="search" value={f.suche} onChange={(e) => setze({ suche: e.target.value })} />
        </label>
        <label>
          Größe
          <select value={f.groesse} onChange={(e) => setze({ groesse: e.target.value as Filter['groesse'] })}>
            <option value="">alle</option>
            <option value="klein">klein</option>
            <option value="mittel">mittelgroß</option>
            <option value="gross">groß</option>
          </select>
        </label>
        <label>
          Energie
          <select value={f.energie} onChange={(e) => setze({ energie: e.target.value as Filter['energie'] })}>
            <option value="">alle</option>
            <option value="ruhig">ruhig</option>
            <option value="mittel">mittel</option>
            <option value="hoch">hoch</option>
          </select>
        </label>
        {haken.map(([k, text]) => (
          <label key={k} className="haken">
            <input type="checkbox" checked={f[k]} onChange={(e) => setze({ [k]: e.target.checked })} />
            {text}
          </label>
        ))}
        <button type="button" onClick={() => setze(leererFilter)}>
          Zurücksetzen
        </button>
      </form>
      <p className="hinweis">Die Filter beruhen auf unseren eigenen, ungeprüften Einschätzungen. Jeder Hund ist anders.</p>
      <p aria-live="polite">{liste.length} Treffer</p>
      {liste.length ? (
        <ul className="raster">
          {liste.map((b) => (
            <Karte key={b.id} rasse={b} />
          ))}
        </ul>
      ) : (
        <p>Keine Rasse passt zu diesen Filtern.</p>
      )}
    </>
  );
}
