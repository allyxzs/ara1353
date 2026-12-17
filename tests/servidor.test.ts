
import { test } from "node:test";
import assert from "node:assert/strict";
import { handler } from "../src/servidor.ts";

function call(method: string, url: string, body = ""): Promise<{ code: number; body: string }> {
  return new Promise((resolve) => {
    const listeners: Record<string, Function> = {};
    const req: any = { method, url, on: (ev: string, fn: Function) => { listeners[ev] = fn; } };
    const res: any = { code: 0, body: "",
      writeHead(code: number) { this.code = code; },
      end(b: string) { this.body = b; resolve({ code: this.code, body: b }); } };
    handler(req, res);
    if (listeners.data) listeners.data(body);
    if (listeners.end) listeners.end();
  });
}
test("health, demo and explore endpoints", async () => {
  const health = await call("GET", "/api/health");
  assert.equal(health.code, 200);
  assert.deepEqual(JSON.parse(health.body), { ok: true, agente: "ara1353", porta: 13530 });
  const demo = await call("GET", "/api/demo");
  assert.equal(JSON.parse(demo.body).metrics.connectionCount, 10);
  const post = await call("POST", "/api/explore",
    JSON.stringify({ dances: [{ name: "Forró", origin: "Brazil", family: "folk", bpm: 130, since: 1940 }] }));
  assert.equal(JSON.parse(post.body).metrics.danceCount, 1);
  const bad = await call("POST", "/api/explore", "{}");
  assert.equal(bad.code, 400);
});
