import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <>
      <h1>Seite nicht gefunden</h1>
      <p>
        Hier ist nur Gras. <Link to="/">Zurück zur Startseite</Link>
      </p>
    </>
  );
}
