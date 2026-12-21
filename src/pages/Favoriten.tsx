import { Link } from 'react-router-dom';
import { breeds } from '../lib/breeds';
import { useFavoriten } from '../lib/useStored';
import { Karte } from '../components/ui';

export default function Favoriten() {
  const { ids } = useFavoriten();
  const liste = breeds.filter((b) => ids.includes(b.id));
  return (
    <>
      <h1>Deine Favoriten</h1>
      <p>Sie werden nur in diesem Browser gespeichert.</p>
      {liste.length ? (
        <ul className="raster">
          {liste.map((b) => (
            <Karte key={b.id} rasse={b} />
          ))}
        </ul>
      ) : (
        <p>
          Noch keine Favoriten. Tippe im <Link to="/rassen">Lexikon</Link> auf das Herz.
        </p>
      )}
    </>
  );
}
