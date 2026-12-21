import { breeds } from '../lib/breeds';
import { aspca } from '../data/futter';
import { studie } from './Detail';

export default function Quellen() {
  return (
    <>
      <h1>Quellen und Bildnachweise</h1>
      <p>
        Rassentexte sind eigene Zusammenfassungen auf Basis der deutschsprachigen Wikipedia (CC BY-SA 4.0). Bewertungspunkte, Vorlieben, Pflege- und Bewegungstipps sowie beide Tests sind eigene, ungeprüfte Einschätzungen.
      </p>
      <ul>
        <li>
          <a href={studie}>McMillan, K. M. et al. (2024): Longevity of companion dog breeds. Scientific Reports</a> (CC BY 4.0)
        </li>
        <li>
          <a href={aspca}>ASPCA: People Foods to Avoid Feeding Your Pets</a>
        </li>
      </ul>
      <h2>Rassen</h2>
      <ul>
        {breeds.map((b) => (
          <li key={b.id}>
            <strong>{b.name}:</strong> <a href={b.quelle.url}>Artikel</a>
            {b.bild ? (
              <>
                {' '}
                · Foto von {b.bild.author}, {b.bild.licenseUrl ? <a href={b.bild.licenseUrl}>{b.bild.license}</a> : b.bild.license}, <a href={b.bild.source}>Wikimedia Commons</a> (verkleinert)
              </>
            ) : (
              ' · eigener Platzhalter statt Foto'
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
