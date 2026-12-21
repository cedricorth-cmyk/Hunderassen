import { useState } from 'react';
import { Link } from 'react-router-dom';
import { breeds } from '../lib/breeds';
import { passFragen, top3, type Angaben, type Treffer } from '../lib/passtest';
import { Bild, TierarztHinweis } from '../components/ui';

export default function PassTest() {
  const [angaben, setAngaben] = useState<Partial<Angaben>>({});
  const [treffer, setTreffer] = useState<Treffer[] | null>(null);
  const komplett = passFragen.every((f) => angaben[f.key]);

  return (
    <>
      <h1>Welcher Hund passt zu mir?</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (komplett) setTreffer(top3(breeds, angaben as Angaben));
        }}
      >
        {passFragen.map((f) => (
          <fieldset key={f.key}>
            <legend>{f.frage}</legend>
            {f.optionen.map(([wert, text]) => (
              <label key={wert} className="haken">
                <input
                  type="radio"
                  name={f.key}
                  value={wert}
                  required
                  checked={angaben[f.key] === wert}
                  onChange={() => {
                    setAngaben({ ...angaben, [f.key]: wert });
                    setTreffer(null);
                  }}
                />
                {text}
              </label>
            ))}
          </fieldset>
        ))}
        <button type="submit">Passende Rassen zeigen</button>
      </form>
      <div aria-live="polite">
        {treffer && (
          <section>
            <h2>Deine Top 3</h2>
            <p className="hinweis">Eine grobe Orientierung aus ungeprüften Einschätzungen. Auch ein Besuch im Tierheim lohnt sich.</p>
            <ol className="treffer">
              {treffer.map((t) => (
                <li key={t.rasse.id}>
                  <Bild rasse={t.rasse} nachweis />
                  <div>
                    <h3>
                      <Link to={`/rassen/${t.rasse.id}`}>{t.rasse.name}</Link>
                    </h3>
                    <ul>
                      {t.hinweise.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
            <TierarztHinweis />
          </section>
        )}
      </div>
    </>
  );
}
