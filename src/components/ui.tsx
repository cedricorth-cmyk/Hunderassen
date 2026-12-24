import { Link } from 'react-router-dom';
import { bildUrl, groesseText, werteText, type Breed, type Wert } from '../lib/breeds';
import { useFavoriten } from '../lib/useStored';

export function Bild({ rasse, verdeckt = false, nachweis = false }: { rasse: Breed; verdeckt?: boolean; nachweis?: boolean }) {
  const b = rasse.bild;
  return (
    <figure>
      <img src={bildUrl(rasse)} alt={verdeckt ? 'Gesuchte Hunderasse' : b ? rasse.name : `Zeichnung: ${rasse.name}`} width="800" height="600" loading="lazy" style={{ objectPosition: rasse.fokus }} />
      {!b && !verdeckt && <figcaption>Eigene Zeichnung, kein Foto</figcaption>}
      {nachweis && b && (
        <figcaption>
          Foto: {b.author} · {b.licenseUrl ? <a href={b.licenseUrl}>{b.license}</a> : b.license} · <a href={b.source}>Wikimedia Commons</a> (verkleinert)
        </figcaption>
      )}
    </figure>
  );
}

export function FavKnopf({ rasse }: { rasse: Breed }) {
  const { ids, umschalten } = useFavoriten();
  const an = ids.includes(rasse.id);
  return (
    <button type="button" className="fav" aria-pressed={an} aria-label={`${rasse.name} als Favorit`} onClick={() => umschalten(rasse.id)}>
      {an ? '♥' : '♡'}
    </button>
  );
}

export function Karte({ rasse }: { rasse: Breed }) {
  return (
    <li className="karte">
      <Link to={`/rassen/${rasse.id}`}>
        <Bild rasse={rasse} />
        <strong>{rasse.name}</strong>
        <span>
          {groesseText[rasse.groesse]} · {rasse.land}
        </span>
      </Link>
      <FavKnopf rasse={rasse} />
    </li>
  );
}

export function Punkte({ wert }: { wert: number }) {
  return (
    <span className="punkte" role="img" aria-label={`${wert} von 5`}>
      {'●'.repeat(wert)}
      {'○'.repeat(5 - wert)}
    </span>
  );
}

export function Werte({ rasse }: { rasse: Breed }) {
  return (
    <dl className="werte">
      {(Object.keys(werteText) as Wert[]).map((k) => (
        <div key={k}>
          <dt>{werteText[k]}</dt>
          <dd>
            <Punkte wert={rasse.werte[k]} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function AuflagenHinweis() {
  return <p className="hinweis">⚖️ Für diese Rasse gelten in vielen Bundesländern, Kantonen oder Ländern besondere Auflagen oder Verbote, teils auch ein Einfuhrverbot. Vor der Anschaffung unbedingt bei der Gemeinde erkundigen.</p>;
}

export function TierarztHinweis() {
  return (
    <p className="hinweis" role="note">
      ⚕️ Diese Angaben ersetzen keinen Tierarzt. Im Notfall sofort eine Praxis oder Tierklinik anrufen.
    </p>
  );
}
