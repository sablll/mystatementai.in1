/**
 * End-to-end test against the BUILT production server (dist/server.cjs)
 * running WITHOUT a GEMINI_API_KEY — proving digital PDFs convert via
 * the free parser alone, and scanned PDFs reach the Gemini branch
 * (which then reports the missing key instead of calling any API).
 *
 * Run after `npm run build`:  npx tsx tests/e2e-server.test.ts
 */

import assert from "assert";
import { spawn, type ChildProcess } from "child_process";
import { sbiFixture, hdfcFixture, imageOnlyFixture, buildPdf } from "./fixtures";
import { extractPdfItems } from "../api/_lib/pdfText";

const BASE = "http://127.0.0.1:3000";
let passed = 0;
let failed = 0;

async function test(name: string, fn: () => Promise<void>) {
  try {
    await fn();
    passed++;
    console.log(`  PASS  ${name}`);
  } catch (err: any) {
    failed++;
    console.log(`  FAIL  ${name}\n        ${err.message}`);
  }
}

async function post(path: string, body: any, headers: Record<string, string> = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
  const json: any = await res.json().catch(() => null);
  return { status: res.status, json };
}

async function waitForHealth(timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE}/api/health`);
      if (res.ok) return;
    } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("Server did not become healthy in time");
}

async function main() {
  const env = { ...process.env, NODE_ENV: "production" };
  delete (env as any).GEMINI_API_KEY;
  const server: ChildProcess = spawn("node", ["dist/server.cjs"], {
    cwd: process.cwd(),
    env,
    stdio: ["ignore", "pipe", "pipe"],
  });
  let serverLog = "";
  server.stdout?.on("data", (d) => (serverLog += d));
  server.stderr?.on("data", (d) => (serverLog += d));

  try {
    await waitForHealth();
    console.log("\n== E2E: built server, no GEMINI_API_KEY ==");

    await test("Digital PDF (base64) converts via parser, no AI key needed", async () => {
      const { status, json } = await post("/api/convert-statement", {
        base64Data: sbiFixture().toString("base64"),
        mimeType: "application/pdf",
        fileName: "sbi.pdf",
      });
      assert.strictEqual(status, 200, JSON.stringify(json));
      assert.strictEqual(json.success, true);
      assert.strictEqual(json.data.engine, "parser");
      assert.strictEqual(json.data.transactions.length, 6);
      assert.strictEqual(json.data.reconciled, true);
      assert.strictEqual(json.data.currency, "INR");
    });

    await test("Browser flow (pdfItems) converts via parser", async () => {
      const { items } = await extractPdfItems(new Uint8Array(hdfcFixture()));
      const { status, json } = await post("/api/convert-statement", {
        textData: "--- PAGE 1 ---\n(dummy text, items carry the data)",
        pdfItems: items,
        mimeType: "application/pdf",
        fileName: "hdfc.pdf",
      });
      assert.strictEqual(status, 200, JSON.stringify(json));
      assert.strictEqual(json.data.engine, "parser");
      assert.strictEqual(json.data.transactions.length, 5);
    });

    await test("Scanned PDF reaches Gemini branch (fails only on missing key)", async () => {
      const { status, json } = await post("/api/convert-statement", {
        base64Data: imageOnlyFixture().toString("base64"),
        mimeType: "application/pdf",
        fileName: "scan.pdf",
      });
      assert.strictEqual(status, 500);
      assert.strictEqual(json.success, false);
      assert.ok(/GEMINI_API_KEY/.test(json.error), `error should be about the missing key, got: ${json.error}`);
    });

    await test("Encrypted PDF without password → 400 PASSWORD_REQUIRED", async () => {
      const { items } = await extractPdfItems(new Uint8Array(sbiFixture()));
      const encrypted = buildPdf(
        [{ texts: items.map((it) => ({ x: it.x, y: it.y, size: 8, text: it.str })) }],
        { password: "secret99" }
      );
      const noPw = await post("/api/convert-statement", {
        base64Data: encrypted.toString("base64"),
        mimeType: "application/pdf",
        fileName: "locked.pdf",
      });
      assert.strictEqual(noPw.status, 400, JSON.stringify(noPw.json));
      assert.strictEqual(noPw.json.code, "PASSWORD_REQUIRED");

      const withPw = await post("/api/convert-statement", {
        base64Data: encrypted.toString("base64"),
        mimeType: "application/pdf",
        fileName: "locked.pdf",
        pdfPassword: "secret99",
      });
      assert.strictEqual(withPw.status, 200, JSON.stringify(withPw.json));
      assert.strictEqual(withPw.json.data.engine, "parser");
      assert.strictEqual(withPw.json.data.transactions.length, 6);
    });

    await test("REST API /api/v2/convert uses parser too", async () => {
      const { status, json } = await post(
        "/api/v2/convert",
        { base64Data: hdfcFixture().toString("base64"), mimeType: "application/pdf", fileName: "hdfc.pdf" },
        { "x-api-key": "st_live_testkey123" }
      );
      assert.strictEqual(status, 200, JSON.stringify(json));
      assert.strictEqual(json.data.engine, "parser");
      assert.strictEqual(json.data.transactions.length, 5);
    });

    await test("Response shape matches the existing contract", async () => {
      const { json } = await post("/api/convert-statement", {
        base64Data: sbiFixture().toString("base64"),
        mimeType: "application/pdf",
        fileName: "sbi.pdf",
      });
      const d = json.data;
      for (const key of ["bankName", "accountHolderName", "accountNumber", "ifscSwift", "statementPeriod",
        "startingBalance", "endingBalance", "totalDeposits", "totalWithdrawals", "currency",
        "transactionsCount", "transactions"]) {
        assert.ok(key in d, `missing key: ${key}`);
      }
      const t = d.transactions[0];
      for (const key of ["id", "date", "description", "category", "reference", "deposit", "withdrawal", "balance"]) {
        assert.ok(key in t, `missing tx key: ${key}`);
      }
    });
  } finally {
    server.kill("SIGTERM");
    await new Promise((r) => setTimeout(r, 500));
    if (failed > 0) console.log("\n--- server log tail ---\n" + serverLog.slice(-2000));
  }

  console.log(`\n== E2E Summary: ${passed} passed, ${failed} failed ==\n`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error("E2E runner crashed:", err);
  process.exit(1);
});
