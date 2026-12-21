export const aspca = 'https://www.aspca.org/pet-care/animal-poison-control/people-foods-avoid-feeding-your-pets';

export const futter = [
  { name: 'Schokolade, Kaffee, Koffein', risiko: 'gefährlich', text: 'Erbrechen, Herzrhythmusstörungen, Krämpfe bis zum Tod. Je dunkler die Schokolade, desto gefährlicher.' },
  { name: 'Weintrauben und Rosinen', risiko: 'gefährlich', text: 'Können die Nieren schädigen.' },
  { name: 'Xylit (Birkenzucker)', risiko: 'gefährlich', text: 'In Kaugummi, Süßwaren, Zahnpasta: Unterzucker und Leberschäden möglich.' },
  { name: 'Zwiebeln, Knoblauch, Schnittlauch', risiko: 'gefährlich', text: 'Schädigen die roten Blutkörperchen.' },
  { name: 'Macadamianüsse', risiko: 'gefährlich', text: 'Schwäche, Zittern, Erbrechen, Fieber.' },
  { name: 'Alkohol und roher Hefeteig', risiko: 'gefährlich', text: 'Vergiftung; Hefeteig geht im Magen auf.' },
  { name: 'Salz und sehr Salziges', risiko: 'gefährlich', text: 'In größeren Mengen Erbrechen, Zittern, Krämpfe.' },
  { name: 'Knochen', risiko: 'vorsicht', text: 'Verletzungs- und Verschlussgefahr im Verdauungstrakt.' },
  { name: 'Rohes Fleisch und rohe Eier', risiko: 'vorsicht', text: 'Mögliche Keime wie Salmonellen.' },
  { name: 'Andere Nüsse (z. B. Walnüsse, Mandeln)', risiko: 'vorsicht', text: 'Sehr fettreich; Magen-Darm-Probleme möglich.' },
  { name: 'Milchprodukte', risiko: 'vorsicht', text: 'Viele Hunde vertragen Milchzucker schlecht.' },
] as const;
