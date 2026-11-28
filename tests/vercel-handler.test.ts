/**
 * Direct test of the Vercel serverless handler (api/convert-statement.ts)
 * with mock req/res, WITHOUT a GEMINI_API_KEY.
 * Run: npx tsx tests/vercel-handler.test.ts
 */

import assert from "assert";
import handler from "../api/convert-statement";
import { sbiFixture, imageOnlyFixture } from "./fixtures";

delete process.env.GEMINI_API_KEY;

function mockRes() {
  const res: any = {
    statusCode: 0,
    body: null,
    headers: {} as Record<string, string>,
    setHeader(k: string, v: string) { this.headers[k] = v; },
    status(code: number) { this.statusCode = code; return this; },
    json(payload: any) { this.body = payload; return this; },
  };
  return res;
}

async function main() {
  let passed = 0, failed = 0;
  const test = async (name: string, fn: () => Promise<void>) => {
    try { await fn(); passed++; console.log(`  PASS  ${name}`); }
    catch (e: any) { failed++; console.log(`  FAIL  ${name}\n        ${e.message}`); }
  };

  console.log("\n== Vercel handler (api/convert-statement.ts), no GEMINI_API_KEY ==");

  await test("Digital PDF → 200 via parser", async () => {
    const req: any = {
      method: "POST",
      body: { base64Data: sbiFixture().toString("base64"), mimeType: "application/pdf", fileName: "sbi.pdf" },
    };
    const res = mockRes();
    await handler(req, res);
    assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
    assert.strictEqual(res.body.data.engine, "parser");
    assert.strictEqual(res.body.data.transactions.length, 6);
    assert.strictEqual(res.body.data.reconciled, true);
  });

  await test("Scanned PDF → reaches Gemini branch, 500 on missing key (no API called)", async () => {
    const req: any = {
      method: "POST",
      body: { base64Data: imageOnlyFixture().toString("base64"), mimeType: "application/pdf", fileName: "scan.pdf" },
    };
    const res = mockRes();
    await handler(req, res);
    assert.strictEqual(res.statusCode, 500);
    assert.ok(/GEMINI_API_KEY/.test(res.body.error), res.body.error);
  });

  await test("GET → 405 unchanged", async () => {
    const req: any = { method: "GET", body: {} };
    const res = mockRes();
    await handler(req, res);
    assert.strictEqual(res.statusCode, 405);
  });

  console.log(`\n== Vercel handler Summary: ${passed} passed, ${failed} failed ==\n`);
  if (failed > 0) process.exit(1);
}

main().catch((e) => { console.error(e); process.exit(1); });
