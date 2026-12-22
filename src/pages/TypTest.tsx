import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { byId } from '../lib/breeds';
import { fragen, typen, werteAus, type Typ } from '../lib/typtest';
import { Bild } from '../components/ui';

function Ergebnis({ typ, neu }: { typ: Typ; neu: () => void }) {
  const [status, setStatus] = useState('');
  const rasse = byId(typ.id);
  if (!rasse) return null;

  const teilen = async () => {
    const url = window.location.href;
    const text = `Ich bin „${typ.titel}“ – ein ${rasse.name}!`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Pfotenwelt', text, url });
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setStatus('Link kopiert.');
      }
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setStatus(`Teilen nicht möglich. Link: ${url}`);
    }
  };

  return (
    <section className="ergebnis">
      <h2>
        Du bist: {rasse.name} – {typ.titel}
      </h2>
      <Bild rasse={rasse} nachweis />
      <p>{typ.text}</p>
      <p>So ist die Rasse: {rasse.charakter}</p>
      <p className="knoepfe">
        <button type="button" onClick={teilen}>
          Ergebnis teilen
        </button>
        <Link className="knopf zweit" to={`/rassen/${rasse.id}`}>
          Zur Rasse
        </Link>
        <button type="button" onClick={neu}>
          Test neu starten
        </button>
      </p>
      <p aria-live="polite">{status}</p>
    </section>
  );
}

export default function TypTest() {
  const [params, setParams] = useSearchParams();
  const [wahl, setWahl] = useState<number[]>([]);
  const fertig = typen.find((t) => t.id === params.get('ergebnis'));
  const nr = wahl.length;
  const frage = fragen[nr];

  const antworte = (j: number) => {
    const neu = [...wahl, j];
    if (neu.length === fragen.length) {
      setWahl([]);
      setParams({ ergebnis: werteAus(neu).id });
    } else setWahl(neu);
  };

  return (
    <>
      <h1>Welcher Hundetyp bist du?</h1>
      <p>Nur zum Spaß – kein wissenschaftlicher Test.</p>
      {fertig ? (
        <Ergebnis typ={fertig} neu={() => setParams({})} />
      ) : (
        frage && (
          <section>
            <p>
              Frage {nr + 1} von {fragen.length}
            </p>
            <progress value={nr} max={fragen.length} aria-label="Fortschritt" />
            <h2 aria-live="polite">{frage.frage}</h2>
            <div className="antworten">
              {frage.antworten.map((a, j) => (
                <button type="button" key={`${nr}-${j}`} onClick={() => antworte(j)}>
                  {a.text}
                </button>
              ))}
            </div>
            {nr > 0 && (
              <button type="button" className="zweit" onClick={() => setWahl(wahl.slice(0, -1))}>
                ← Zurück
              </button>
            )}
          </section>
        )
      )}
    </>
  );
}
