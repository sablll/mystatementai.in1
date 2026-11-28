/**
 * Tests for StatementAI's free non-AI parser.
 * Run: npx tsx tests/parser.test.ts
 * Exits non-zero on any failure. No AI API is called anywhere here —
 * the Gemini fallback is represented by a stub that only records calls.
 */

import assert from "assert";
import {
  parseAmount,
  parseDateToken,
  parseStatementItems,
  parseStatementText,
} from "../api/_lib/statementParser";
import { extractPdfItems, PdfPasswordError } from "../api/_lib/pdfText";
import { tryLocalParse } from "../api/_lib/convertCore";
import {
  buildPdf,
  sbiFixture,
  hdfcFixture,
  iciciFixture,
  usdFixture,
  eurFixture,
  imageOnlyFixture,
} from "./fixtures";

let passed = 0;
let failed = 0;

async function test(name: string, fn: () => void | Promise<void>) {
  try {
    await fn();
    passed++;
    console.log(`  PASS  ${name}`);
  } catch (err: any) {
    failed++;
    console.log(`  FAIL  ${name}`);
    console.log(`        ${err.message}`);
  }
}

function approx(actual: number, expected: number, eps = 0.01) {
  assert.ok(Math.abs(actual - expected) <= eps, `expected ${expected}, got ${actual}`);
}

async function main() {
  console.log("\n== Unit: parseAmount ==");
  await test("Indian grouping 1,00,000.50", () => {
    assert.strictEqual(parseAmount("1,00,000.50")!.value, 100000.5);
  });
  await test("Western grouping 100,000.50", () => {
    assert.strictEqual(parseAmount("100,000.50")!.value, 100000.5);
  });
  await test("European 1.234,56", () => {
    assert.strictEqual(parseAmount("1.234,56")!.value, 1234.56);
  });
  await test("Decimal comma 84,30", () => {
    assert.strictEqual(parseAmount("84,30")!.value, 84.3);
  });
  await test("Currency symbol + Cr marker", () => {
    const p = parseAmount("$1,250.00 Cr")!;
    assert.strictEqual(p.value, 1250);
    assert.strictEqual(p.drCr, "Cr");
  });
  await test("Parentheses negative", () => {
    assert.strictEqual(parseAmount("(450.00)")!.value, -450);
  });
  await test("Non-amount rejected", () => {
    assert.strictEqual(parseAmount("UPI/SWIGGY"), null);
    assert.strictEqual(parseAmount(""), null);
  });

  console.log("\n== Unit: parseDateToken ==");
  await test("dd MMM yyyy", () => assert.strictEqual(parseDateToken("01 Apr 2024"), "2024-04-01"));
  await test("dd/mm/yyyy DMY", () => assert.strictEqual(parseDateToken("05/04/2024"), "2024-04-05"));
  await test("mm/dd/yyyy MDY when ordered", () =>
    assert.strictEqual(parseDateToken("04/05/2024", { order: "MDY" }), "2024-04-05"));
  await test("Unambiguous day>12 forces DMY", () =>
    assert.strictEqual(parseDateToken("25/04/2024", { order: "MDY" }), "2024-04-25"));
  await test("dd/mm/yy two-digit year", () => assert.strictEqual(parseDateToken("02/04/24"), "2024-04-02"));
  await test("ISO passthrough", () => assert.strictEqual(parseDateToken("2024-04-01"), "2024-04-01"));
  await test("Invalid date rejected", () => assert.strictEqual(parseDateToken("31/02/2024"), null));

  console.log("\n== SBI-style PDF (INR, Txn Date/Value Date/Ref columns) ==");
  const sbiItems = (await extractPdfItems(new Uint8Array(sbiFixture()))).items;
  const sbi = parseStatementItems(sbiItems)!;
  await test("SBI: parsed, 6 transactions", () => {
    assert.ok(sbi, "parser returned null");
    assert.strictEqual(sbi.transactions.length, 6);
  });
  await test("SBI: bank/currency/account/IFSC metadata", () => {
    assert.strictEqual(sbi.bankName, "State Bank of India");
    assert.strictEqual(sbi.currency, "INR");
    assert.strictEqual(sbi.accountNumber, "12345678901");
    assert.strictEqual(sbi.ifscSwift, "SBIN0123456");
    assert.strictEqual(sbi.accountHolderName, "RAMESH KUMAR");
  });
  await test("SBI: row values (debit/credit/balance)", () => {
    const t0 = sbi.transactions[0];
    assert.strictEqual(t0.date, "2024-04-01");
    assert.strictEqual(t0.withdrawal, 450);
    assert.strictEqual(t0.deposit, null);
    assert.strictEqual(t0.balance, 9550);
    const t1 = sbi.transactions[1];
    assert.strictEqual(t1.deposit, 50000);
    assert.strictEqual(t1.balance, 59550);
    assert.strictEqual(sbi.transactions[5].deposit, 1250.5);
  });
  await test("SBI: totals + balances + reconciled", () => {
    approx(sbi.totalDeposits, 51250.5);
    approx(sbi.totalWithdrawals, 18749);
    approx(sbi.startingBalance, 10000);
    approx(sbi.endingBalance, 42501.5);
    assert.strictEqual(sbi.reconciled, true);
    assert.strictEqual(sbi.engine, "parser");
  });

  console.log("\n== HDFC-style PDF (Narration, dd/mm/yy, wrapped narration) ==");
  const hdfc = parseStatementItems((await extractPdfItems(new Uint8Array(hdfcFixture()))).items)!;
  await test("HDFC: 5 transactions, wrapped narration merged", () => {
    assert.ok(hdfc);
    assert.strictEqual(hdfc.transactions.length, 5);
    assert.ok(hdfc.transactions[3].description.includes("SERVICES MUMBAI"), `desc: ${hdfc.transactions[3].description}`);
  });
  await test("HDFC: dates + totals + reconciled", () => {
    assert.strictEqual(hdfc.transactions[0].date, "2024-04-02");
    approx(hdfc.totalDeposits, 76540.25);
    approx(hdfc.totalWithdrawals, 7069);
    approx(hdfc.startingBalance, 25000);
    approx(hdfc.endingBalance, 94471.25);
    assert.strictEqual(hdfc.reconciled, true);
  });

  console.log("\n== ICICI-style PDF (S.No. column, Amount (INR) headers) ==");
  const icici = parseStatementItems((await extractPdfItems(new Uint8Array(iciciFixture()))).items)!;
  await test("ICICI: 4 transactions despite serial-number column", () => {
    assert.ok(icici);
    assert.strictEqual(icici.transactions.length, 4);
    assert.strictEqual(icici.transactions[0].date, "2024-04-01");
    assert.strictEqual(icici.transactions[0].withdrawal, 999);
  });
  await test("ICICI: currency INR from header, derived opening balance", () => {
    assert.strictEqual(icici.currency, "INR");
    approx(icici.startingBalance, 15000);
    approx(icici.endingBalance, 63150.5);
    assert.strictEqual(icici.reconciled, true);
  });

  console.log("\n== USD PDF (Chase, mm/dd/yyyy, $ amounts) ==");
  const usd = parseStatementItems((await extractPdfItems(new Uint8Array(usdFixture()))).items)!;
  await test("USD: currency + MDY dates + totals", () => {
    assert.ok(usd);
    assert.strictEqual(usd.currency, "USD");
    assert.strictEqual(usd.transactions.length, 4);
    assert.strictEqual(usd.transactions[0].date, "2024-04-02");
    assert.strictEqual(usd.transactions[0].withdrawal, 6.5);
    approx(usd.totalDeposits, 3200);
    approx(usd.totalWithdrawals, 1636.49);
    approx(usd.endingBalance, 3563.51);
    assert.strictEqual(usd.reconciled, true);
  });

  console.log("\n== EUR PDF (decimal-comma amounts) ==");
  const eur = parseStatementItems((await extractPdfItems(new Uint8Array(eurFixture()))).items)!;
  await test("EUR: currency + decimal-comma parsing + reconciled", () => {
    assert.ok(eur);
    assert.strictEqual(eur.currency, "EUR");
    assert.strictEqual(eur.transactions.length, 3);
    assert.strictEqual(eur.transactions[0].withdrawal, 84.3);
    assert.strictEqual(eur.transactions[1].deposit, 2800);
    approx(eur.endingBalance, 6765.7);
    assert.strictEqual(eur.reconciled, true);
  });

  console.log("\n== Multi-page PDF (repeated header on page 2) ==");
  const multi = parseStatementItems((await extractPdfItems(new Uint8Array(sbiFixture({ twoPages: true })))).items)!;
  await test("Multi-page: all 6 rows, header not parsed as transaction", () => {
    assert.ok(multi);
    assert.strictEqual(multi.transactions.length, 6);
    approx(multi.totalDeposits, 51250.5);
    assert.strictEqual(multi.reconciled, true);
  });

  console.log("\n== Reconciliation failure (tampered balance) ==");
  const tampered = parseStatementItems((await extractPdfItems(new Uint8Array(sbiFixture({ tamperBalance: true })))).items)!;
  await test("Tampered: rows returned but reconciled=false with warning", () => {
    assert.ok(tampered);
    assert.strictEqual(tampered.transactions.length, 6);
    assert.strictEqual(tampered.reconciled, false);
    assert.ok(tampered.parserWarnings.length > 0);
  });

  console.log("\n== Password-protected PDF ==");
  const encrypted = buildPdf(
    [{ texts: (await extractPdfItems(new Uint8Array(sbiFixture()))).items.map((it) => ({ x: it.x, y: it.y, size: 8, text: it.str })) }],
    { password: "test1234" }
  );
  await test("No password → PASSWORD_REQUIRED", async () => {
    let caught: any = null;
    try { await extractPdfItems(new Uint8Array(encrypted)); } catch (e) { caught = e; }
    assert.ok(caught instanceof PdfPasswordError, `got: ${caught}`);
    assert.strictEqual(caught.code, "PASSWORD_REQUIRED");
  });
  await test("Wrong password → PASSWORD_INCORRECT", async () => {
    let caught: any = null;
    try { await extractPdfItems(new Uint8Array(encrypted), "wrongpass"); } catch (e) { caught = e; }
    assert.ok(caught instanceof PdfPasswordError, `got: ${caught}`);
    assert.strictEqual(caught.code, "PASSWORD_INCORRECT");
  });
  await test("Correct password → extracts + parses", async () => {
    const { items } = await extractPdfItems(new Uint8Array(encrypted), "test1234");
    assert.ok(items.length > 0);
    const parsed = parseStatementItems(items)!;
    assert.ok(parsed);
    assert.strictEqual(parsed.transactions.length, 6);
  });
  await test("tryLocalParse base64 + pdfPassword path", async () => {
    const parsed = await tryLocalParse({
      base64Data: encrypted.toString("base64"),
      mimeType: "application/pdf",
      pdfPassword: "test1234",
    });
    assert.ok(parsed);
    assert.strictEqual(parsed!.transactions.length, 6);
  });

  console.log("\n== Routing: scanned PDF → Gemini fallback (stubbed) ==");
  await test("Image-only PDF yields zero text items", async () => {
    const { items } = await extractPdfItems(new Uint8Array(imageOnlyFixture()));
    assert.strictEqual(items.length, 0);
  });
  await test("Image-only PDF routes to Gemini stub; digital PDF does not", async () => {
    let geminiCalls = 0;
    const geminiStub = async (_input: any) => { geminiCalls++; return { engine: "gemini-stub" }; };
    const convert = async (input: any) => {
      const local = await tryLocalParse(input);
      if (local) return local;
      return geminiStub(input);
    };
    const scanned = await convert({ base64Data: imageOnlyFixture().toString("base64"), mimeType: "application/pdf" });
    assert.strictEqual((scanned as any).engine, "gemini-stub");
    assert.strictEqual(geminiCalls, 1);
    const digital = await convert({ base64Data: sbiFixture().toString("base64"), mimeType: "application/pdf" });
    assert.strictEqual((digital as any).engine, "parser");
    assert.strictEqual(geminiCalls, 1, "Gemini must not be called for digital PDFs");
  });
  await test("tryLocalParse with pdfItems (browser flow) skips Gemini", async () => {
    const parsed = await tryLocalParse({ pdfItems: sbiItems });
    assert.ok(parsed);
    assert.strictEqual(parsed!.transactions.length, 6);
  });

  console.log("\n== Text mode (client-extracted textData) ==");
  await test("Tab-joined line text with ₹ → INR, rows parsed", () => {
    const text = [
      "State Bank of India",
      "Account No: 12345678901",
      "Opening Balance\t₹10,000.00",
      "Txn Date\tDescription\tDebit\tCredit\tBalance",
      "01 Apr 2024\tUPI/SWIGGY\t₹450.00\t\t₹9,550.00",
      "03 Apr 2024\tSALARY ACME\t\t₹50,000.00\t₹59,550.00",
      "05 Apr 2024\tATM WDL\t₹5,000.00\t\t₹54,550.00",
    ].join("\n");
    const parsed = parseStatementText(text)!;
    assert.ok(parsed);
    assert.strictEqual(parsed.currency, "INR");
    assert.strictEqual(parsed.transactions.length, 3);
    assert.strictEqual(parsed.transactions[0].withdrawal, 450);
    assert.strictEqual(parsed.transactions[1].deposit, 50000);
    assert.strictEqual(parsed.reconciled, true);
  });
  await test("Legacy flat-blob text → generic fallback finds rows", () => {
    const blob = "--- PAGE 1 ---\n01 Apr 2024 UPI SWIGGY 450.00 9,550.00 03 Apr 2024 SALARY ACME 50,000.00 59,550.00";
    const parsed = parseStatementText(blob);
    assert.ok(parsed, "expected generic fallback to find rows");
    assert.ok(parsed!.transactions.length >= 2);
  });
  await test("Empty/garbage text → null (Gemini fallback)", () => {
    assert.strictEqual(parseStatementText(""), null);
    assert.strictEqual(parseStatementText("hello world no transactions here"), null);
  });

  console.log(`\n== Summary: ${passed} passed, ${failed} failed ==\n`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error("Test runner crashed:", err);
  process.exit(1);
});
