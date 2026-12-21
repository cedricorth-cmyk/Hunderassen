import { aspca, futter } from '../data/futter';
import { TierarztHinweis } from '../components/ui';

export default function Futter() {
  return (
    <>
      <h1>Was darf mein Hund nicht fressen?</h1>
      <TierarztHinweis />
      <ul className="futter">
        {futter.map((f) => (
          <li key={f.name} className={f.risiko}>
            <h2>{f.name}</h2>
            <p>
              <strong>{f.risiko === 'gefährlich' ? '⛔ Gefährlich' : '⚠️ Vorsicht'}:</strong> {f.text}
            </p>
          </li>
        ))}
      </ul>
      <p>Die Liste ist nicht vollständig.</p>
      <p>
        Quelle: <a href={aspca}>ASPCA – People Foods to Avoid Feeding Your Pets</a> (englisch)
      </p>
    </>
  );
}
