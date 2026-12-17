
import { test } from "node:test";
import assert from "node:assert/strict";
import { DEMO, explore, summary } from "../src/core.ts";
import { chartSvg } from "../src/grafico.ts";

test("demo constellation totals", () => {
  const e = explore(DEMO);
  assert.equal(e.dances.length, 8);
  assert.equal(e.connectionCount, 10);
  assert.equal(e.meanBpm, 125);
  assert.equal(e.hubDegree, 3);
  assert.deepEqual(e.warnings, []);
});
test("curiosities from data", () => {
  const e = explore(DEMO);
  assert.match(e.oldest, /Ballet \(1661\)/);
  assert.match(e.fastest, /BPM\)/);
});
test("isolated dance warns", () => {
  const e = explore({ dances: [
    { name: "A", origin: "X", family: "f1", bpm: 60, since: 1900 },
    { name: "B", origin: "Y", family: "f2", bpm: 200, since: 1950 },
  ]});
  assert.ok(e.warnings.includes("isolated_dance"));
});
test("rejects empty input", () => {
  assert.throws(() => explore({ dances: [] }));
  assert.throws(() => explore({} as any));
});
test("summary and chart shapes", () => {
  const e = explore(DEMO);
  const s: any = summary(e);
  assert.equal(s.metrics.connectionCount, 10);
  assert.equal(s.items.length, 8);
  assert.equal(chartSvg(e), chartSvg(e));
  assert.match(chartSvg(e), /Samba|Tango/);
});
