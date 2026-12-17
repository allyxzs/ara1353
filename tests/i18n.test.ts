
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

test("page is trilingual with EN default and saved preference", () => {
  for (const lang of ["en", "pt", "es"]) assert.ok(PAGE.includes(`data-lang="${lang}"`), lang);
  assert.ok(PAGE.includes('localStorage.getItem("ara1353-lang") || "en"'));
  assert.ok(PAGE.includes('localStorage.setItem("ara1353-lang"'));
  assert.ok(PAGE.includes('<html lang="en">'));
  for (const key of ['"title":', '"subtitle":', '"run":', '"m_meanBpm":', '"w_isolated_dance":', '"footer":']) {
    assert.equal(PAGE.split(key).length - 1, 3, key);
  }
});
test("readmes exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    assert.ok(text.includes("README.pt-BR.md") && text.includes("README.es.md"), f);
    assert.ok(text.includes("assets/demo.gif"), f);
  }
});
