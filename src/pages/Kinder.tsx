import { useEffect, useState } from 'react';
import { bildUrl, breeds } from '../lib/breeds';
import { erzeugeMemory } from '../lib/memory';
import { kinderRegeln, q } from '../data/ratgeber';
import { Quellen } from '../components/Quellenliste';

function Memory() {
  const [karten, setKarten] = useState(() => erzeugeMemory(breeds, 6));
  const [offen, setOffen] = useState<number[]>([]);
  const [gefunden, setGefunden] = useState<string[]>([]);
  const [zuege, setZuege] = useState(0);
  const paar = offen.length === 2;

  useEffect(() => {
    if (!paar) return;
    const zu = window.setTimeout(() => setOffen([]), 1200);
    return () => window.clearTimeout(zu);
  }, [paar]);

  const waehle = (i: number) => {
    const karte = karten[i];
    if (!karte || paar || offen.includes(i) || gefunden.includes(karte.id)) return;
    const neu = [...offen, i];
    if (neu.length === 2) {
      setZuege(zuege + 1);
      if (karten[neu[0] as number]?.id === karte.id) {
        setGefunden([...gefunden, karte.id]);
        setOffen([]);
        return;
      }
    }
    setOffen(neu);
  };

  const fertig = gefunden.length * 2 === karten.length;
  return (
    <section>
      <h2>Hunde-Memory</h2>
      <p aria-live="polite">{fertig ? `Geschafft in ${zuege} Zügen! 🎉` : `${zuege} Züge · ${gefunden.length} Paare gefunden`}</p>
      <ul className="memory">
        {karten.map((b, i) => {
          const sichtbar = offen.includes(i) || gefunden.includes(b.id);
          return (
            <li key={i}>
              <button type="button" aria-label={sichtbar ? `Karte ${i + 1}: ${b.name}` : `Karte ${i + 1}, verdeckt`} onClick={() => waehle(i)}>
                {sichtbar ? <img src={bildUrl(b)} alt="" style={{ objectPosition: b.fokus }} /> : <span aria-hidden="true">🐾</span>}
              </button>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => {
          setKarten(erzeugeMemory(breeds, 6));
          setOffen([]);
          setGefunden([]);
          setZuege(0);
        }}
      >
        Neu mischen
      </button>
      <p className="hinweis">Die Fotonachweise stehen unter „Quellen und Bildnachweise“.</p>
    </section>
  );
}

export default function Kinder() {
  return (
    <>
      <h1>Kinder-Ecke</h1>
      <h2>So gehst du mit Hunden um</h2>
      <ol>
        {kinderRegeln.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ol>
      <Memory />
      <Quellen liste={[q.bisse]} />
    </>
  );
}
