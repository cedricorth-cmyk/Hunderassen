export interface Typ {
  id: string;
  titel: string;
  text: string;
}

/** Die id ist zugleich die id der passenden Rasse. */
export const typen: Typ[] = [
  { id: 'labrador-retriever', titel: 'Der herzliche Menschenfreund', text: 'Du bist offen, gut gelaunt und für andere da – und gutes Essen weißt du sehr zu schätzen.' },
  { id: 'border-collie', titel: 'Der kluge Kopf', text: 'Du denkst voraus, lernst schnell und brauchst Aufgaben, die dich wirklich fordern.' },
  { id: 'siberian-husky', titel: 'Die Abenteuerseele', text: 'Du willst raus, weiterkommen und Neues erleben – am liebsten mit deinem Rudel.' },
  { id: 'shiba', titel: 'Der eigene Kopf', text: 'Du weißt, was du willst, brauchst deinen Freiraum und machst dein Ding.' },
  { id: 'mops', titel: 'Der gemütliche Spaßvogel', text: 'Du bringst andere zum Lachen und weißt, dass Pausen eine Kunst sind.' },
  { id: 'deutscher-schaeferhund', titel: 'Der verlässliche Beschützer', text: 'Auf dich ist Verlass: Du übernimmst Verantwortung und passt auf deine Leute auf.' },
  { id: 'jack-russell-terrier', titel: 'Das Energiebündel', text: 'Du bist spontan, mutig und immer in Bewegung.' },
  { id: 'cavalier-king-charles-spaniel', titel: 'Das sanfte Herz', text: 'Du bist einfühlsam, liebst Nähe und sorgst für eine friedliche Stimmung.' },
];

export interface Frage {
  frage: string;
  antworten: { text: string; typ: string }[];
}

const A = ['labrador-retriever', 'border-collie', 'siberian-husky', 'shiba'];
const B = ['mops', 'deutscher-schaeferhund', 'jack-russell-terrier', 'cavalier-king-charles-spaniel'];

const roh: [string, string[]][] = [
  ['Ein freier Samstag. Was machst du?', ['Freunde treffen und zusammen essen', 'Etwas Neues lernen', 'Ab in die Natur, je weiter desto besser', 'Allein etwas tun, worauf ich Lust habe']],
  ['Wie sieht dein perfekter Abend aus?', ['Sofa, Snacks und Lachen', 'Schauen, dass zu Hause alles erledigt ist', 'Noch eine Runde Sport', 'Kuscheln und reden']],
  ['In einer Gruppe bist du …', ['die Person, mit der alle gut auskommen', 'die Person mit dem Plan', 'die Person, die alle mitzieht', 'die stille Beobachterin oder der stille Beobachter']],
  ['Jemand ist traurig. Du …', ['bringst die Person zum Lachen', 'fragst, wie du konkret helfen kannst', 'schlägst vor, sofort etwas zu unternehmen', 'hörst lange zu und bist einfach da']],
  ['Deine größte Stärke?', ['Freundlichkeit', 'Schnelles Verstehen', 'Ausdauer', 'Unabhängigkeit']],
  ['Was nervt dich am meisten?', ['Hektik', 'Unzuverlässigkeit', 'Stillsitzen', 'Streit']],
  ['Dein Traumurlaub?', ['Badesee mit der ganzen Familie', 'Städtereise mit vielen Entdeckungen', 'Trekking im hohen Norden', 'Eine ruhige Hütte nur für mich']],
  ['Eine neue Regel kommt. Du …', ['machst sie dir so bequem wie möglich', 'hältst dich daran und achtest darauf, dass andere es auch tun', 'testest sofort die Grenzen', 'machst mit, damit alle zufrieden sind']],
  ['Dein Lieblingsspiel?', ['Ball holen, immer wieder', 'Knobeln und Strategie', 'Fangen und Rennen', 'Verstecken, aber nach meinen Regeln']],
  ['Was beschreibt dich am besten?', ['Gemütlich und witzig', 'Treu und pflichtbewusst', 'Quirlig und mutig', 'Liebevoll und sanft']],
];

export const fragen: Frage[] = roh.map(([frage, texte], i) => ({
  frage,
  antworten: texte.map((text, j) => ({ text, typ: (i % 2 === 0 ? A : B)[j] as string })),
}));

/** Meiste Punkte gewinnt; bei Gleichstand der zuletzt gewählte unter den Führenden. */
export function werteAus(wahl: number[]): Typ {
  if (wahl.length !== fragen.length) throw new Error('Nicht alle Fragen beantwortet');
  const gewaehlt = wahl.map((j, i) => {
    const a = fragen[i]?.antworten[j];
    if (!a) throw new Error('Ungültige Antwort');
    return a.typ;
  });
  const punkte = new Map<string, number>();
  for (const t of gewaehlt) punkte.set(t, (punkte.get(t) ?? 0) + 1);
  const max = Math.max(...punkte.values());
  const sieger = [...gewaehlt].reverse().find((t) => punkte.get(t) === max);
  return typen.find((t) => t.id === sieger) as Typ;
}
