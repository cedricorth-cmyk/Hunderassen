import { Link, useParams } from 'react-router-dom';
import { byId, groesseText, lebensText } from '../lib/breeds';
import { Bild, AuflagenHinweis, FavKnopf, TierarztHinweis, Werte } from '../components/ui';
import NotFound from './NotFound';

export const studie = 'https://www.nature.com/articles/s41598-023-50458-w';

export default function Detail() {
  const b = byId(useParams().id);
  if (!b) return <NotFound />;
  const l = b.lebenserwartung;
  return (
    <article>
      <p>
        <Link to="/rassen">← Zum Lexikon</Link>
      </p>
      <div className="titel">
        <h1>{b.name}</h1>
        <FavKnopf rasse={b} />
      </div>
      <p>
        {groesseText[b.groesse]} · {b.land} {b.fci !== null && `· FCI-Standard Nr. ${b.fci}`}
      </p>
      {b.auflagen && <AuflagenHinweis />}
      <div className="zwei">
        <Bild rasse={b} nachweis />
        <section>
          <h2>Auf einen Blick</h2>
          <Werte rasse={b} />
          <p className="hinweis">Punkte, „mag“, Pflege und Bewegung sind eigene Einschätzungen und nicht wissenschaftlich geprüft.</p>
        </section>
      </div>
      <h2>Herkunft und Historie</h2>
      <p>{b.herkunft}</p>
      <p>
        <strong>Ursprüngliche Aufgabe:</strong> {b.aufgabe}
      </p>
      <h2>Charakter</h2>
      <p>{b.charakter}</p>
      <div className="zwei">
        <section>
          <h2>Das mag sie oft</h2>
          <ul>
            {b.mag.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Das mag sie eher nicht</h2>
          <ul>
            {b.magNicht.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      </div>
      <h2>Pflege und Bewegung</h2>
      <p>{b.pflege}</p>
      <p>{b.bewegung}</p>
      <h2>Gesundheit und Lebenserwartung</h2>
      {b.gesundheit.length ? (
        <ul>
          {b.gesundheit.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      ) : (
        <p>In der genutzten Quelle sind keine rassetypischen Krankheiten belegt. Das heißt nicht, dass es keine gibt.</p>
      )}
      <p>
        <strong>Lebenserwartung (Median):</strong> {lebensText(b)}
        {l.ci && ` (95-%-Bereich: ${l.ci})`}
      </p>
      <TierarztHinweis />
      <h2>Quellen</h2>
      <ul>
        <li>
          <a href={b.quelle.url}>Wikipedia: {b.quelle.titel}</a> (Herkunft, Charakter, Gesundheit; CC BY-SA 4.0)
        </li>
        <li>
          <a href={studie}>McMillan et al. 2024, Scientific Reports</a> (Lebensdauer von Hunden in Großbritannien, {l.studienname ? `Eintrag „${l.studienname}“` : 'diese Rasse ist darin nicht aufgeführt'})
        </li>
      </ul>
    </article>
  );
}
