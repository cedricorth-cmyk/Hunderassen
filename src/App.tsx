import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { useStored } from './lib/useStored';
import Home from './pages/Home';
import Lexikon from './pages/Lexikon';
import Detail from './pages/Detail';
import Geschichte from './pages/Geschichte';
import TypTest from './pages/TypTest';
import PassTest from './pages/PassTest';
import Vergleich from './pages/Vergleich';
import Favoriten from './pages/Favoriten';
import Futter from './pages/Futter';
import Quiz from './pages/Quiz';
import Quellen from './pages/Quellen';
import NotFound from './pages/NotFound';
import Ratgeber from './pages/Ratgeber';
import Hundealter from './pages/Hundealter';
import Kosten from './pages/Kosten';
import Namen from './pages/Namen';
import Kinder from './pages/Kinder';
import Suche from './pages/Suche';
import { ratgeber } from './data/ratgeber';

const gruppen: { titel: string; links: [string, string][] }[] = [
  {
    titel: 'Entdecken',
    links: [
      ['/rassen', 'Lexikon'],
      ['/vergleich', 'Vergleich'],
      ['/favoriten', 'Favoriten'],
      ['/geschichte', 'Geschichte'],
    ],
  },
  {
    titel: 'Mitmachen',
    links: [
      ['/test-typ', 'Welcher Hund bist du?'],
      ['/test-passend', 'Welcher passt zu dir?'],
      ['/quiz', 'Quiz'],
      ['/namen', 'Hundenamen'],
      ['/kinder', 'Kinder-Ecke'],
    ],
  },
  {
    titel: 'Ratgeber',
    links: [
      ['/erster-hund', 'Der erste Hund'],
      ['/tierschutz', 'Mischlinge und Tierschutz'],
      ['/erste-hilfe', 'Erste Hilfe'],
      ['/futter', 'Giftiges Futter'],
      ['/hundealter', 'Hundealter'],
      ['/kosten', 'Kosten'],
    ],
  },
];

export default function App() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [offen, setOffen] = useState(false);
  const [theme, setTheme] = useStored('theme');
  const dunkel = theme ? theme === 'dunkel' : window.matchMedia('(prefers-color-scheme: dark)').matches;

  useEffect(() => {
    document.documentElement.dataset.theme = dunkel ? 'dunkel' : 'hell';
  }, [dunkel]);

  // Aufgeklappte Menügruppen schließen: bei Klick daneben oder Escape.
  useEffect(() => {
    const zu = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key !== 'Escape' : navRef.current?.contains(e.target as Node)) return;
      navRef.current?.querySelectorAll('details[open]').forEach((d) => d.removeAttribute('open'));
    };
    document.addEventListener('click', zu);
    document.addEventListener('keydown', zu);
    return () => {
      document.removeEventListener('click', zu);
      document.removeEventListener('keydown', zu);
    };
  }, []);

  const vorher = useRef(pathname);
  useEffect(() => {
    setOffen(false);
    navRef.current?.querySelectorAll('details[open]').forEach((d) => d.removeAttribute('open'));
    if (vorher.current === pathname) return;
    vorher.current = pathname;
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <button type="button" className="skip" onClick={() => main.current?.focus()}>
        Zum Inhalt springen
      </button>
      <header>
        <Link to="/" className="logo">
          🐾 Pfotenwelt
        </Link>
        <div className="kopf-knoepfe">
          <button type="button" onClick={() => setTheme(dunkel ? 'hell' : 'dunkel')}>
            {dunkel ? '☀️ Hell' : '🌙 Dunkel'}
          </button>
          <button type="button" className="menue" aria-expanded={offen} aria-controls="nav" onClick={() => setOffen(!offen)}>
            ☰ Menü
          </button>
        </div>
        <nav id="nav" ref={navRef} aria-label="Hauptmenü" className={offen ? 'offen' : ''}>
          <NavLink to="/" end>
            Start
          </NavLink>
          {gruppen.map((g) => (
            <details key={g.titel} name="menue" className={g.links.some(([to]) => pathname.startsWith(to)) ? 'aktiv' : ''}>
              <summary>{g.titel}</summary>
              <ul>
                {g.links.map(([to, text]) => (
                  <li key={to}>
                    <NavLink to={to}>{text}</NavLink>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <NavLink to="/suche">🔍 Suche</NavLink>
        </nav>
      </header>
      <main ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rassen" element={<Lexikon />} />
          <Route path="/rassen/:id" element={<Detail />} />
          <Route path="/geschichte" element={<Geschichte />} />
          <Route path="/test-typ" element={<TypTest />} />
          <Route path="/test-passend" element={<PassTest />} />
          <Route path="/vergleich" element={<Vergleich />} />
          <Route path="/favoriten" element={<Favoriten />} />
          <Route path="/futter" element={<Futter />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/quellen" element={<Quellen />} />
          {ratgeber.map((r) => (
            <Route key={r.pfad} path={r.pfad} element={<Ratgeber key={r.pfad} seite={r} />} />
          ))}
          <Route path="/hundealter" element={<Hundealter />} />
          <Route path="/kosten" element={<Kosten />} />
          <Route path="/namen" element={<Namen />} />
          <Route path="/kinder" element={<Kinder />} />
          <Route path="/suche" element={<Suche />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>
        <p>
          <Link to="/quellen">Quellen und Bildnachweise</Link>
        </p>
        <p>Gesundheitsangaben ersetzen keinen Tierarzt.</p>
      </footer>
    </>
  );
}
