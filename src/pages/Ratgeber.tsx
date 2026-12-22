import type { Ratgeber as Seite } from '../data/ratgeber';
import { TierarztHinweis } from '../components/ui';
import { Quellen } from '../components/Quellenliste';

export default function Ratgeber({ seite }: { seite: Seite }) {
  return (
    <article>
      <h1>{seite.titel}</h1>
      <p>{seite.einleitung}</p>
      {seite.tierarzt && <TierarztHinweis />}
      {seite.abschnitte.map((a) => (
        <section key={`${seite.pfad}-${a.titel}`}>
          <h2>{a.titel}</h2>
          <ul className={a.checkliste ? 'checkliste' : ''}>
            {a.punkte.map((p) => (
              <li key={p}>
                {a.checkliste ? (
                  <label className="haken">
                    <input type="checkbox" />
                    <span>{p}</span>
                  </label>
                ) : (
                  p
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Quellen liste={seite.quellen} />
      <p className="hinweis">Eigene Zusammenfassung; Ergänzungen über die Quellen hinaus sind nicht fachlich geprüft.</p>
    </article>
  );
}
