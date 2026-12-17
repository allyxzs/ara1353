
import { readFileSync, writeFileSync } from "node:fs";
import { DEMO, explore, summary } from "./core.ts";
import type { Exploration } from "./core.ts";
import { chartSvg } from "./grafico.ts";
import { serve, PORT } from "./servidor.ts";
const VERSION = "1.0.0";
function show(e: Exploration, lang: string): void {
  const title = lang === "pt" ? "ARA 1353 — Explorador de Dança (demo, 2026-12-17)"
    : lang === "es" ? "ARA 1353 — Explorador de Danza (demo, 2026-12-17)"
    : "ARA 1353 — Dance Explorer (demo, 2026-12-17)";
  console.log(title);
  for (const d of e.dances) {
    console.log(`- ${d.name.padEnd(12)} ${d.family.padEnd(10)} ${d.origin.padEnd(10)} ${d.bpm} BPM links=${d.degree}`);
  }
  console.log(`${e.dances.length} dances · ${e.connectionCount} connections · mean ${e.meanBpm} BPM · hub ${e.hub}`);
  console.log(`oldest ${e.oldest} · fastest ${e.fastest}`);
  for (const w of e.warnings) console.log("warning:", w);
}
const args = process.argv.slice(2);
const langIdx = args.indexOf("--lang");
const lang = langIdx >= 0 ? args[langIdx + 1] : "en";
const jsonOut = args.includes("--json");
const cmd = args[0] || "help";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1353", VERSION);
  else if (cmd === "demo") { const e = explore(DEMO); jsonOut ? console.log(JSON.stringify(summary(e))) : show(e, lang); }
  else if (cmd === "explore") {
    const e = explore(JSON.parse(readFileSync(args[1], "utf-8")));
    jsonOut ? console.log(JSON.stringify(summary(e))) : show(e, lang);
  } else if (cmd === "grafico") {
    const svg = chartSvg(explore(DEMO));
    if (args[1]) writeFileSync(args[1], svg); else process.stdout.write(svg);
  } else if (cmd === "serve") serve();
  else console.log(`ARA 1353 Dance Explorer ${VERSION}\nUsage:\n  ./bin/ara1353 demo [--json] [--lang en|pt|es]\n  ./bin/ara1353 explore exemplo/dancas.json [--json]\n  ./bin/ara1353 grafico [out.svg]\n  ./bin/ara1353 serve   # http://127.0.0.1:${PORT}\n  ./bin/ara1353 --version`);
} catch (e: any) {
  console.error("error:", String(e?.message || e));
  process.exit(2);
}
