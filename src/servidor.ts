
import { createServer } from "node:http";
import { DEMO, explore, summary } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 13530;
export function handler(req: any, res: any): void {
  const send = (code: number, type: string, body: string): void => {
    res.writeHead(code, { "Content-Type": type }); res.end(body);
  };
  const json = (code: number, v: object): void => send(code, "application/json", JSON.stringify(v));
  if (req.method === "GET" && req.url === "/") return send(200, "text/html; charset=utf-8", PAGE);
  if (req.method === "GET" && req.url === "/api/health") return json(200, { ok: true, agente: "ara1353", porta: PORT });
  if (req.method === "GET" && req.url === "/api/demo") return json(200, summary(explore(DEMO)));
  if (req.method === "POST" && req.url === "/api/explore") {
    let body = "";
    req.on("data", (c: any) => { body += c; });
    req.on("end", () => {
      try { json(200, summary(explore(JSON.parse(body)))); }
      catch (e: any) { json(400, { error: String(e?.message || e) }); }
    });
    return;
  }
  return json(404, { error: "not found" });
}
export function serve(): void {
  createServer(handler).listen(PORT, "127.0.0.1", () =>
    console.log(`ARA 1353 Dance Explorer at http://127.0.0.1:${PORT}`));
}
