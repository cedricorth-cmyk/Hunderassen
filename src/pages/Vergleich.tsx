import { useSearchParams } from 'react-router-dom';
import { breeds, byId, groesseText, lebensText, werteText, type Breed, type Wert } from '../lib/breeds';
import { Bild, Punkte, TierarztHinweis } from '../components/ui';

export default function Vergleich() {
  const [params, setParams] = useSearchParams();
  const ids = [0, 1, 2].map((i) => params.get(`r${i + 1}`) ?? '');
  const gewaehlt = ids.map((id) => byId(id)).filter((b): b is Breed => !!b);

  const waehle = (i: number, id: string) => {
    const p = new URLSearchParams(params);
    if (id) p.set(`r${i + 1}`, id);
    else p.delete(`r${i + 1}`);
    setParams(p, { replace: true });
  };

  const zeilen: [string, (b: Breed) => React.ReactNode][] = [
    ['Größe', (b) => groesseText[b.groesse]],
    ['Herkunft', (b) => b.land],
    ['Lebenserwartung', lebensText],
    ...(Object.keys(werteText) as Wert[]).map((k): [string, (b: Breed) => React.ReactNode] => [werteText[k], (b) => <Punkte wert={b.werte[k]} />]),
    ['Charakter', (b) => b.charakter],
    ['Gesundheit', (b) => b.gesundheit.join(', ') || 'keine belegte Angabe'],
  ];

  return (
    <>
      <h1>Rassenvergleich</h1>
      <div className="filter">
        {ids.map((id, i) => (
          <label key={i}>
            Rasse {i + 1}
            <select value={id} onChange={(e) => waehle(i, e.target.value)}>
              <option value="">– wählen –</option>
              {[...breeds]
                .sort((a, b) => a.name.localeCompare(b.name, 'de'))
                .map((b) => (
                  <option key={b.id} value={b.id} disabled={ids.includes(b.id) && b.id !== id}>
                    {b.name}
                  </option>
                ))}
            </select>
          </label>
        ))}
      </div>
      {gewaehlt.length < 2 ? (
        <p>Wähle mindestens zwei Rassen.</p>
      ) : (
        <>
          {/* Fokussierbar, damit man die Tabelle auch per Tastatur seitlich scrollen kann. */}
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
          <div className="scroll" tabIndex={0} role="region" aria-label="Vergleichstabelle">
            <table>
              <thead>
                <tr>
                  <td />
                  {gewaehlt.map((b) => (
                    <th key={b.id} scope="col">
                      <Bild rasse={b} nachweis />
                      {b.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {zeilen.map(([name, wert]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    {gewaehlt.map((b) => (
                      <td key={b.id}>{wert(b)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TierarztHinweis />
        </>
      )}
    </>
  );
}
