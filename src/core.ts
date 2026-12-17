
// Core: dance connection graph. Pure and testable, zero dependencies.
export type Dance = { name: string; origin: string; family: string; bpm: number; since: number };
export type Scored = Dance & { degree: number; links: string[] };
export type Exploration = {
  dances: Scored[]; connectionCount: number; meanBpm: number; hubDegree: number;
  hub: string; oldest: string; fastest: string; warnings: string[];
};
export const DEMO: { dances: Dance[] } = { dances: [
  { name: "Samba", origin: "Brazil", family: "latin", bpm: 100, since: 1917 },
  { name: "Salsa", origin: "Cuba", family: "latin", bpm: 180, since: 1960 },
  { name: "Tango", origin: "Argentina", family: "ballroom", bpm: 120, since: 1880 },
  { name: "Waltz", origin: "Austria", family: "ballroom", bpm: 180, since: 1780 },
  { name: "Flamenco", origin: "Spain", family: "folk", bpm: 120, since: 1770 },
  { name: "Ballet", origin: "France", family: "classical", bpm: 90, since: 1661 },
  { name: "Hip-hop", origin: "USA", family: "street", bpm: 95, since: 1973 },
  { name: "Breakdance", origin: "USA", family: "street", bpm: 115, since: 1970 },
]};
const round1 = (v: number): number => Math.round(v * 10) / 10;
export function explore(input: { dances?: Dance[] }): Exploration {
  const dances = input?.dances;
  if (!Array.isArray(dances) || dances.length === 0) throw new Error('input needs a non-empty "dances" array');
  for (const d of dances) {
    if (!d.name || !(d.bpm > 0)) throw new Error("each dance needs name and bpm > 0");
  }
  const links: string[][] = dances.map(() => []);
  let connectionCount = 0;
  for (let i = 0; i < dances.length; i++) {
    for (let j = i + 1; j < dances.length; j++) {
      const a = dances[i], b = dances[j];
      const linked = (a.family && a.family === b.family) || (a.origin && a.origin === b.origin)
        || Math.abs(a.bpm - b.bpm) <= 10;
      if (linked) { connectionCount++; links[i].push(b.name); links[j].push(a.name); }
    }
  }
  const scored: Scored[] = dances.map((d, i) => ({ ...d, degree: links[i].length, links: links[i] }))
    .sort((x, y) => y.degree - x.degree || x.name.localeCompare(y.name));
  const bpms = dances.map((d) => d.bpm);
  const warnings: string[] = [];
  if (scored.some((d) => d.degree === 0)) warnings.push("isolated_dance");
  if (Math.max(...bpms) - Math.min(...bpms) < 20) warnings.push("narrow_tempo");
  if (new Set(dances.map((d) => d.family)).size <= 1) warnings.push("single_family");
  const oldest = [...dances].sort((a, b) => a.since - b.since)[0];
  const fastest = [...dances].sort((a, b) => b.bpm - a.bpm)[0];
  return {
    dances: scored, connectionCount,
    meanBpm: round1(bpms.reduce((s, v) => s + v, 0) / bpms.length),
    hubDegree: scored[0].degree, hub: scored[0].name,
    oldest: `${oldest.name} (${oldest.since})`, fastest: `${fastest.name} (${fastest.bpm} BPM)`,
    warnings,
  };
}
export function summary(e: Exploration): object {
  return {
    metrics: { danceCount: e.dances.length, connectionCount: e.connectionCount, meanBpm: e.meanBpm, hubDegree: e.hubDegree },
    items: e.dances.map((d) => ({
      name: d.name,
      detail: `${d.family} · ${d.origin} · ${d.bpm} BPM · since ${d.since} · links: ${d.links.join(", ") || "—"}`,
      value: d.degree,
    })),
    warnings: e.warnings, hub: e.hub, oldest: e.oldest, fastest: e.fastest,
  };
}
