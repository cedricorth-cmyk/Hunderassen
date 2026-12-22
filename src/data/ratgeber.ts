export interface Quelle {
  titel: string;
  url: string;
}

export interface Ratgeber {
  pfad: string;
  titel: string;
  einleitung: string;
  tierarzt?: boolean;
  abschnitte: { titel: string; punkte: string[]; checkliste?: boolean }[];
  quellen: Quelle[];
}

export const q = {
  tierschutzbund: { titel: 'Deutscher Tierschutzbund: Hundehaltung', url: 'https://www.tierschutzbund.de/tiere-themen/haustiere/hunde/hundehaltung/' },
  avsab: { titel: 'American Veterinary Society of Animal Behavior: Positionspapiere (englisch)', url: 'https://avsab.org/resources/position-statements/' },
  bisse: { titel: 'American Veterinary Medical Association: Preventing dog bites (englisch)', url: 'https://www.avma.org/resources-tools/pet-owners/dog-bite-prevention' },
  ersteHilfe: { titel: 'American Veterinary Medical Association: First aid tips for pet owners (englisch)', url: 'https://www.avma.org/resources-tools/pet-owners/emergencycare/first-aid-tips-pet-owners' },
  alter: { titel: 'Wang et al. (2020): Quantitative Translation of Dog-to-Human Aging, Cell Systems (englisch)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7484147/' },
} satisfies Record<string, Quelle>;

export const ratgeber: Ratgeber[] = [
  {
    pfad: '/erster-hund',
    titel: 'Der erste Hund',
    einleitung: 'Ein Hund begleitet dich viele Jahre. Diese Schritte helfen beim guten Start.',
    abschnitte: [
      {
        titel: 'Vor der Entscheidung',
        checkliste: true,
        punkte: ['Habe ich für bis zu 14 Jahre genug Zeit?', 'Erlaubt der Mietvertrag einen Hund, und ist die Vermietung einverstanden?', 'Kann ich die laufenden Kosten tragen?', 'Passt die Rasse oder der Hundetyp wirklich zu meinem Alltag?'],
      },
      {
        titel: 'Vor dem Einzug besorgen',
        checkliste: true,
        punkte: ['Fress- und Wassernapf', 'Halsband oder Geschirr und Leine', 'Körbchen oder Liegeplatz an einem zugfreien, ruhigen Ort', 'Kamm oder Bürste passend zum Fell', 'Spielzeug und etwas zum Kauen', 'Kotbeutel', 'Haftpflichtversicherung und Anmeldung zur Hundesteuer klären'],
      },
      {
        titel: 'Die ersten Wochen (Empfehlungen ohne wissenschaftliche Prüfung)',
        checkliste: true,
        punkte: ['Ankommen lassen: wenig Besuch, fester Rückzugsort', 'Feste Zeiten für Futter, Spaziergang und Ruhe', 'Tierarztpraxis aussuchen und vorstellen', 'Kennzeichnen lassen (Chip) und in einem Haustierregister eintragen', 'Neue Eindrücke langsam und in kleinen Schritten'],
      },
      {
        titel: 'Grundkommandos ohne Strafe (Übungsschritte nicht fachlich geprüft)',
        punkte: [
          'Belohne erwünschtes Verhalten sofort, mit Futter, Spiel oder Lob.',
          'Sitz: Leckerli über die Nase nach hinten führen; sobald der Po den Boden berührt, belohnen.',
          'Komm: in ruhiger Umgebung beginnen, freudig rufen, jedes Kommen belohnen und nie schimpfen.',
          'Bleib: erst eine Sekunde, dann langsam Dauer und Abstand steigern.',
          'Aus: etwas Gleichwertiges zum Tausch anbieten.',
          'Übe kurz und oft. Druck, Härte, Stromhalsbänder, Stachel- oder Würgehalsbänder schaden.',
        ],
      },
    ],
    quellen: [q.tierschutzbund, q.avsab],
  },
  {
    pfad: '/tierschutz',
    titel: 'Mischlinge und Tierschutz',
    einleitung: 'In den Tierheimen warten viele tausende Hunde auf ein neues Zuhause.',
    abschnitte: [
      {
        titel: 'Adoption',
        punkte: [
          'Im Tierheim kannst du Hunde kennenlernen und vorher mit ihnen spazieren gehen.',
          'Die Mitarbeitenden kennen ihre Tiere und helfen einschätzen, welcher Hund zu dir passt.',
          'Der Anschaffungspreis aus dem Tierheim liegt laut Tierschutzbund bei etwa 300 bis 550 Euro.',
        ],
      },
      {
        titel: 'Mischlinge (Einschätzung, nicht geprüft)',
        punkte: [
          'Bei Mischlingen lassen sich Größe und Wesen weniger sicher vorhersagen, vor allem bei Welpen.',
          'Bei erwachsenen Hunden siehst du, wie sie wirklich sind.',
          'Entscheidend ist der einzelne Hund, nicht das Aussehen.',
        ],
      },
      {
        titel: 'Falls doch vom Züchter',
        checkliste: true,
        punkte: ['Muttertier und Geschwister zeigen lassen', 'Alle Tiere wirken munter und aufgeschlossen', 'Alle Fragen werden beantwortet', 'Es wird über typische Eigenschaften der Rasse aufgeklärt', 'Es wird nach deinen Wohn- und Lebensbedingungen gefragt'],
      },
      {
        titel: 'Vorsicht vor Welpenhandel (Einschätzung, nicht geprüft)',
        punkte: ['Misstrauisch bei Übergabe auf Parkplätzen, Zeitdruck, Schnäppchenpreisen oder fehlendem Muttertier.', 'Kaufe keinen Welpen aus Mitleid: Das hält das Geschäft am Laufen. Melde den Verdacht dem Veterinäramt.'],
      },
    ],
    quellen: [q.tierschutzbund],
  },
  {
    pfad: '/erste-hilfe',
    titel: 'Erste Hilfe',
    einleitung: 'Erste Hilfe überbrückt nur die Zeit bis zur Praxis. Ruf vorher an, damit man sich vorbereiten kann. Schütze dich: Auch ein lieber Hund kann vor Schmerz beißen.',
    tierarzt: true,
    abschnitte: [
      {
        titel: 'Sofort zur Tierarztpraxis oder Klinik bei',
        punkte: ['Atemnot oder Bewusstlosigkeit', 'Verdacht auf Vergiftung', 'starker oder innerer Blutung (z. B. blasses Zahnfleisch, Bluthusten, Kollaps)', 'Krampf länger als 5 Minuten oder zwei Krämpfen in 24 Stunden', 'Anzeichen von Hitzschlag oder Schock', 'Schlangenbiss, Augenverletzung, Verbrennung oder Knochenbruch'],
      },
      {
        titel: 'Vergiftung',
        punkte: ['Sofort anrufen. Verpackung mitnehmen und Alter, Gewicht, Menge und Zeitpunkt nennen.', 'Erbrochenes in einen verschließbaren Beutel packen und mitbringen.'],
      },
      {
        titel: 'Blutung',
        punkte: ['Sauberes Tuch fest direkt auf die Wunde drücken, mindestens 3 Minuten nicht nachsehen.', 'Durchgeblutete Tücher nicht entfernen, sondern weitere darüberlegen.'],
      },
      {
        titel: 'Hitzschlag',
        punkte: ['Zeichen: starkes Hecheln, Speicheln, Schwäche, Verwirrtheit, Erbrechen, verfärbtes Zahnfleisch.', 'In den Schatten bringen, zimmerwarme nasse Tücher an Hals, Achseln und Leisten legen, Luft zufächeln.', 'Nicht in kaltes Wasser setzen. Sofort zur Praxis.'],
      },
      {
        titel: 'Krampfanfall',
        punkte: ['Gegenstände wegräumen, Hund nicht festhalten, Hände vom Maul fernhalten.', 'Dauer mit der Uhr messen, danach warm und ruhig halten und die Praxis anrufen.'],
      },
      {
        titel: 'Verschlucken',
        punkte: ['Bekommt der Hund noch Luft: beruhigen und sofort zur Praxis.', 'Nur einen gut sichtbaren Fremdkörper vorsichtig entfernen und nicht tiefer schieben. Wiederbelebung und Handgriffe lernt man am besten in einem Erste-Hilfe-Kurs.'],
      },
    ],
    quellen: [q.ersteHilfe],
  },
];

export const kinderRegeln = [
  'Kleine Kinder sind mit Hunden nie allein.',
  'Erst fragen, dann streicheln: die Halterin oder den Halter und dann den Hund an der Hand schnuppern lassen.',
  'Einen Hund beim Fressen oder Schlafen in Ruhe lassen.',
  'Nicht an Futter, Spielzeug oder Welpen gehen.',
  'Nicht umarmen, ziehen oder ärgern.',
  'Geht der Hund weg, lässt man ihn gehen.',
  'Kommt ein fremder Hund: ruhig stehen bleiben, nicht schreien und nicht weglaufen.',
];
