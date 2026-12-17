
import type { Exploration } from "./core.ts";
export function chartSvg(e: Exploration): string {
  const max = Math.max(1, ...e.dances.map((d) => d.degree));
  const h = 90 + e.dances.length * 54;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}" role="img" aria-label="Connections per dance">\n<rect width="760" height="${h}" fill="#04201d"/>\n<text x="36" y="48" font-family="sans-serif" font-size="26" font-weight="700" fill="#ffffff">ARA 1353 · connections per dance</text>\n`;
  e.dances.forEach((d, i) => {
    const y = 76 + i * 54;
    const w = Math.round((d.degree / max) * 400);
    out += `<text x="36" y="${y + 20}" font-family="sans-serif" font-size="17" fill="#c8fff4">${d.name}</text>\n<rect x="270" y="${y}" width="${w}" height="26" rx="13" fill="#2dd4bf"/>\n<text x="${284 + w}" y="${y + 20}" font-family="sans-serif" font-size="17" font-weight="700" fill="#38bdf8">${d.degree}</text>\n`;
  });
  return out + "</svg>\n";
}
