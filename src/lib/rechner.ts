/** Wang et al. 2020, anhand von Labradoren: Menschenjahre = 16 · ln(Hundejahre) + 31 */
export const menschenjahre = (hundejahre: number) => 16 * Math.log(hundejahre) + 31;

/** Spannen des Deutschen Tierschutzbundes in Euro, Abruf Dezember 2026. */
export const kostenwerte = {
  anschaffungTierheim: [300, 550],
  erstausstattung: [230, 720],
  jaehrlich: [1200, 1350],
} as const;

export function kosten(jahre: number, extraMonat = 0, anschaffung?: number): [number, number] {
  const k = kostenwerte;
  return [0, 1].map((i) => (anschaffung ?? (k.anschaffungTierheim[i] as number)) + (k.erstausstattung[i] as number) + jahre * ((k.jaehrlich[i] as number) + extraMonat * 12)) as [number, number];
}
