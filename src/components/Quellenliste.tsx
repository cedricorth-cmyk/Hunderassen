import type { Quelle } from '../data/ratgeber';

export function Quellen({ liste }: { liste: Quelle[] }) {
  return (
    <>
      <h2>Quellen</h2>
      <ul>
        {liste.map((x) => (
          <li key={x.url}>
            <a href={x.url}>{x.titel}</a>
          </li>
        ))}
      </ul>
    </>
  );
}
