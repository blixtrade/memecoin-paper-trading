import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const cli = join(dirname(fileURLToPath(import.meta.url)), "..", "bin", "paper.js");
const run = (args, env = {}) => spawnSync(process.execPath, [cli, ...args], { encoding: "utf8", timeout: 10000, env: { ...process.env, NO_COLOR: "1", BLIX_NO_FOOTER: "1", BLIX_QUIET: "1", ...env } });

test("paper reset recovers a corrupt portfolio file, as the error message tells you to", () => {
  const file = join(mkdtempSync(join(tmpdir(), "paper-")), "portfolio.json");
  writeFileSync(file, "{broken");
  const bad = run(["history", "--file", file]);
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /run "paper reset"/);
  const r = run(["reset", "5", "--file", file]);
  assert.equal(r.status, 0, r.stderr);
  const book = JSON.parse(readFileSync(file, "utf8"));
  assert.equal(book.cash, 5);
  assert.deepEqual(book.trades, []);
});

test("paper sell resolves a symbol to its mint before requesting a quote", async () => {
  const { createServer } = await import("node:http");
  const MINT = "9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump";
  let quotedMint;
  const server = createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    quotedMint = url.searchParams.get("inputMint");
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ inAmount: "100000000", outAmount: "250000000", otherAmountThreshold: "249000000", priceImpactPct: "0.001", routePlan: [] }));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const file = join(mkdtempSync(join(tmpdir(), "paper-")), "portfolio.json");
  const book = { version: 1, startSol: 10, cash: 9, positions: { [MINT]: { mint: MINT, symbol: "DCTY", tokens: 100, cost: 1, realized: 0, opened: 0, decimals: 6 } }, trades: [], createdAt: "2026-11-19T00:00:00Z" };
  writeFileSync(file, JSON.stringify(book));
  const { spawn } = await import("node:child_process");
  const child = spawn(process.execPath, [cli, "sell", "dCtY", "all", "--file", file], { env: { ...process.env, NO_COLOR: "1", JUP_API_URL: `http://127.0.0.1:${server.address().port}` } });
  let stdout = "";
  let stderr = "";
  child.stdout.on("data", (data) => (stdout += data));
  child.stderr.on("data", (data) => (stderr += data));
  const code = await new Promise((resolve) => child.on("close", resolve));
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  assert.equal(code, 0, stderr);
  assert.equal(quotedMint, MINT);
  assert.match(stdout, /Sold.*DCTY/);
  assert.equal(JSON.parse(readFileSync(file, "utf8")).positions[MINT], undefined);
});

test("paper sell asks for a mint when a symbol is ambiguous and reports missing positions", () => {
  const mint1 = "9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump";
  const mint2 = "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263";
  const file = join(mkdtempSync(join(tmpdir(), "paper-")), "portfolio.json");
  const position = (mint) => ({ mint, symbol: "PEPE", tokens: 100, cost: 1, realized: 0, opened: 0 });
  writeFileSync(file, JSON.stringify({
    version: 1, startSol: 10, cash: 8, positions: { [mint1]: position(mint1), [mint2]: position(mint2) }, trades: [], createdAt: "2026-11-19T00:00:00Z",
  }));
  const ambiguous = run(["sell", "pepe", "all", "--file", file]);
  assert.equal(ambiguous.status, 1);
  assert.match(ambiguous.stderr, new RegExp(`2 positions are called PEPE\\. Use the mint: ${mint1}, ${mint2}`));
  const missing = run(["sell", "UNKNOWN", "all", "--file", file]);
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /You hold none of this token/);
});

test("paper portfolio says when a position got no quote and counts as 0 in equity", async () => {
  const { createServer } = await import("node:http");
  const MINT = "9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump";
  const server = createServer((req, res) => {
    if (req.url.startsWith("/price/v3")) { res.writeHead(200, { "content-type": "application/json" }); return res.end(JSON.stringify({ [MINT]: { usdPrice: 0.001, decimals: 6 } })); }
    res.writeHead(400, { "content-type": "application/json" }); res.end(JSON.stringify({ error: "No routes found" }));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const file = join(mkdtempSync(join(tmpdir(), "paper-")), "portfolio.json");
  const book = { version: 1, startSol: 10, cash: 9, positions: { [MINT]: { mint: MINT, symbol: "GATOR", tokens: 1000, cost: 1, realized: 0, opened: 0, decimals: 6 } }, trades: [], createdAt: "2026-11-19T00:00:00Z" };
  writeFileSync(file, JSON.stringify(book));
  const { spawn } = await import("node:child_process");
  const child = spawn(process.execPath, [cli, "portfolio", "--file", file], { env: { ...process.env, NO_COLOR: "1", BLIX_NO_FOOTER: "1", JUP_API_URL: `http://127.0.0.1:${server.address().port}` } });
  let stdout = "";
  child.stdout.on("data", (d) => (stdout += d));
  const code = await new Promise((r) => child.on("close", r));
  server.close();
  assert.equal(code, 0);
  assert.match(stdout, /no route/);
  assert.match(stdout, /1 position got no quote, so it counts as 0 SOL in equity/);
});

test("buying the SOL mint is rejected before a quote or portfolio write", () => {
  const file = join(mkdtempSync(join(tmpdir(), "paper-sol-buy-")), "portfolio.json");
  const result = run(["buy", "So11111111111111111111111111111111111111112", "1", "--file", file]);
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /Your paper balance is already in SOL\. Pick a token mint to buy\./);
  assert.equal(existsSync(file), false);
});

test("selling the SOL mint is rejected even when the portfolio has no position", () => {
  const file = join(mkdtempSync(join(tmpdir(), "paper-sol-sell-")), "portfolio.json");
  const result = run(["sell", "So11111111111111111111111111111111111111112", "all", "--file", file]);
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /Your paper balance is already in SOL\. Pick a token mint to buy\./);
  assert.equal(existsSync(file), false);
});
