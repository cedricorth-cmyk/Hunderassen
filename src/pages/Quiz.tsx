import { useState } from 'react';
import { breeds } from '../lib/breeds';
import { erzeugeQuiz } from '../lib/quiz';
import { Bild } from '../components/ui';

export default function Quiz() {
  const [fragen, setFragen] = useState(() => erzeugeQuiz(breeds));
  const [nr, setNr] = useState(0);
  const [punkte, setPunkte] = useState(0);
  const [wahl, setWahl] = useState<number | null>(null);
  const f = fragen[nr];

  const neu = () => {
    setFragen(erzeugeQuiz(breeds));
    setNr(0);
    setPunkte(0);
    setWahl(null);
  };

  return (
    <>
      <h1>Hunde-Quiz</h1>
      {!f ? (
        <section className="ergebnis">
          <h2>
            {punkte} von {fragen.length} Punkten
          </h2>
          <p>{punkte >= 8 ? 'Hundeprofi!' : punkte >= 5 ? 'Gut gemacht!' : 'Im Lexikon kannst du noch stöbern.'}</p>
          <button type="button" onClick={neu}>
            Neues Quiz
          </button>
        </section>
      ) : (
        <section>
          <p>
            Frage {nr + 1} von {fragen.length} · {punkte} Punkte
          </p>
          <h2>{f.frage}</h2>
          {f.bild && <Bild rasse={f.bild} verdeckt nachweis={wahl !== null} />}
          <div className="antworten">
            {f.antworten.map((a, i) => (
              <button
                type="button"
                key={a}
                aria-disabled={wahl !== null}
                className={wahl === null ? '' : i === f.richtig ? 'richtig' : i === wahl ? 'falsch' : ''}
                onClick={() => {
                  if (wahl !== null) return;
                  setWahl(i);
                  if (i === f.richtig) setPunkte(punkte + 1);
                }}
              >
                {a}
              </button>
            ))}
          </div>
          <p aria-live="polite">{wahl === null ? '' : wahl === f.richtig ? '✅ Richtig!' : `❌ Falsch. Richtig ist: ${f.antworten[f.richtig]}`}</p>
          {wahl !== null && (
            <button
              type="button"
              onClick={() => {
                setNr(nr + 1);
                setWahl(null);
              }}
            >
              {nr + 1 === fragen.length ? 'Ergebnis' : 'Weiter'}
            </button>
          )}
        </section>
      )}
    </>
  );
}
