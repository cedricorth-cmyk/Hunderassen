import { Link } from 'react-router-dom';
import { breeds, rasseDesTages } from '../lib/breeds';
import { Bild } from '../components/ui';

export default function Home() {
  const tag = rasseDesTages(new Date());
  return (
    <>
      <section className="held">
        <h1>Willkommen in der Pfotenwelt</h1>
        <p>{breeds.length} Hunderassen entdecken, ihre Geschichte kennenlernen und herausfinden, welcher Hund zu dir passt.</p>
        <p className="knoepfe">
          <Link className="knopf" to="/rassen">
            Zum Lexikon
          </Link>
          <Link className="knopf zweit" to="/test-typ">
            Welcher Hundetyp bist du?
          </Link>
          <Link className="knopf zweit" to="/test-passend">
            Welcher Hund passt zu dir?
          </Link>
        </p>
      </section>
      <section className="tages">
        <Bild rasse={tag} nachweis />
        <div>
          <h2>Rasse des Tages: {tag.name}</h2>
          <p>{tag.charakter}</p>
          <p>{tag.herkunft}</p>
          <Link className="knopf" to={`/rassen/${tag.id}`}>
            Mehr über {tag.name}
          </Link>
        </div>
      </section>
    </>
  );
}
