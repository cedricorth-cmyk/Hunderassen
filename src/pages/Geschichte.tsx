import { timeline } from '../data/timeline';

export default function Geschichte() {
  return (
    <>
      <h1>Vom Wolf zum Familienhund</h1>
      <p>Wann genau der Wolf zum Hund wurde, ist in der Forschung umstritten.</p>
      <ol className="zeitleiste">
        {timeline.map((t) => (
          <li key={t.titel}>
            <p className="zeit">{t.zeit}</p>
            <h2>{t.titel}</h2>
            <p>{t.text}</p>
            <a href={t.quelle} aria-label={`Quelle zu: ${t.titel}`}>
              Quelle
            </a>
          </li>
        ))}
      </ol>
    </>
  );
}
