/**
 * Synthetic bank-statement PDF generator for parser tests.
 * Writes minimal valid PDFs by hand (no deps), including optional
 * password encryption (PDF Standard Security Handler V=2/R=3, RC4-128)
 * so the password-protected path can be tested without external tools.
 */

import { createHash } from "crypto";

export interface TextSpec {
  x: number;
  y: number; // PDF coords, origin bottom-left
  size?: number;
  text: string;
}

export interface PageSpec {
  texts?: TextSpec[];
  /** Raw content-stream drawing ops (for image-only pages). */
  rawOps?: string;
}

const WINANSI_MAP: Record<string, string> = {
  "€": "\x80", "£": "\xa3", "¥": "\xa5", "–": "\x96", "—": "\x97", "‘": "\x91", "’": "\x92", "“": "\x93", "”": "\x94",
};

function toWinAnsi(s: string): string {
  let out = "";
  for (const ch of s) out += WINANSI_MAP[ch] ?? ch;
  return out;
}

function escPdfString(s: string): string {
  return toWinAnsi(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

/* ---------------- RC4 + PDF encryption (V=2, R=3) ---------------- */

const PADDING = Buffer.from(
  "28bf4e5e4e758a4164004e56fffa01082e2e00b6d0683e802f0ca9fe6453697a",
  "hex"
);

function rc4(key: Buffer, data: Buffer): Buffer {
  const S = new Uint8Array(256);
  for (let i = 0; i < 256; i++) S[i] = i;
  let j = 0;
  for (let i = 0; i < 256; i++) {
    j = (j + S[i] + key[i % key.length]) & 0xff;
    [S[i], S[j]] = [S[j], S[i]];
  }
  const out = Buffer.alloc(data.length);
  let a = 0, b = 0;
  for (let n = 0; n < data.length; n++) {
    a = (a + 1) & 0xff;
    b = (b + S[a]) & 0xff;
    [S[a], S[b]] = [S[b], S[a]];
    out[n] = data[n] ^ S[(S[a] + S[b]) & 0xff];
  }
  return out;
}

function md5(...parts: Buffer[]): Buffer {
  const h = createHash("md5");
  for (const p of parts) h.update(p);
  return h.digest();
}

function padPassword(pwd: string): Buffer {
  const bytes = Buffer.from(pwd, "latin1").subarray(0, 32);
  return Buffer.concat([bytes, PADDING.subarray(0, 32 - bytes.length)]);
}

interface EncryptionInfo {
  key: Buffer;
  oValue: Buffer;
  uValue: Buffer;
  fileId: Buffer;
  permissions: number;
}

function computeEncryption(userPwd: string, ownerPwd: string, fileId: Buffer): EncryptionInfo {
  const permissions = -4; // typical: print/copy allowed flags pattern
  // O value (R=3): owner key from owner password, 50 MD5 iterations
  let ownerDigest = md5(padPassword(ownerPwd));
  for (let i = 0; i < 50; i++) ownerDigest = md5(ownerDigest);
  const ownerKey = ownerDigest.subarray(0, 16);
  let oValue = rc4(ownerKey, padPassword(userPwd));
  for (let i = 1; i <= 19; i++) {
    const k = Buffer.from(ownerKey.map((b) => b ^ i));
    oValue = rc4(k, oValue);
  }
  // Encryption key
  const pBytes = Buffer.alloc(4);
  pBytes.writeInt32LE(permissions, 0);
  let keyDigest = md5(padPassword(userPwd), oValue, pBytes, fileId);
  for (let i = 0; i < 50; i++) keyDigest = md5(keyDigest.subarray(0, 16));
  const key = keyDigest.subarray(0, 16);
  // U value (R=3)
  let uValue = rc4(key, md5(PADDING, fileId));
  for (let i = 1; i <= 19; i++) {
    const k = Buffer.from(key.map((b) => b ^ i));
    uValue = rc4(k, uValue);
  }
  uValue = Buffer.concat([uValue, Buffer.alloc(16)]);
  return { key, oValue, uValue, fileId, permissions };
}

function objectKey(encKey: Buffer, objNum: number, genNum: number): Buffer {
  const suffix = Buffer.from([
    objNum & 0xff, (objNum >> 8) & 0xff, (objNum >> 16) & 0xff,
    genNum & 0xff, (genNum >> 8) & 0xff,
  ]);
  const digest = md5(encKey, suffix);
  return digest.subarray(0, Math.min(encKey.length + 5, 16));
}

/* ---------------- PDF builder ---------------- */

export function buildPdf(pages: PageSpec[], opts: { password?: string } = {}): Buffer {
  const fileId = md5(Buffer.from(`statementai-fixture-${pages.length}-${opts.password ? "enc" : "plain"}`));
  const enc = opts.password ? computeEncryption(opts.password, opts.password, fileId) : null;

  interface Obj { body: Buffer; isStream?: boolean; streamData?: Buffer }
  const objects: Obj[] = [];
  const add = (body: string | Buffer): number => {
    objects.push({ body: Buffer.isBuffer(body) ? body : Buffer.from(body, "latin1") });
    return objects.length;
  };
  const addStream = (dict: string, data: Buffer): number => {
    objects.push({ body: Buffer.from(dict, "latin1"), isStream: true, streamData: data });
    return objects.length;
  };

  const fontId = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  const contentIds: number[] = [];
  for (const page of pages) {
    let stream = "";
    for (const t of page.texts || []) {
      stream += `BT /F1 ${t.size || 8} Tf 1 0 0 1 ${t.x} ${t.y} Tm (${escPdfString(t.text)}) Tj ET\n`;
    }
    if (page.rawOps) stream += page.rawOps + "\n";
    const data = Buffer.from(stream, "latin1");
    contentIds.push(addStream(`<< /Length ${data.length} >>`, data));
  }
  const pagesIdPlaceholder = objects.length + pages.length + 1;
  const pageIds: number[] = [];
  for (let i = 0; i < pages.length; i++) {
    pageIds.push(add(`<< /Type /Page /Parent ${pagesIdPlaceholder} 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontId} 0 R >> >> /Contents ${contentIds[i]} 0 R >>`));
  }
  const pagesId = add(`<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`);
  const catalogId = add(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);

  let encryptId = 0;
  if (enc) {
    const hex = (b: Buffer) => `<${b.toString("hex")}>`;
    encryptId = add(`<< /Filter /Standard /V 2 /R 3 /Length 128 /O ${hex(enc.oValue)} /U ${hex(enc.uValue)} /P ${enc.permissions} >>`);
  }

  const chunks: Buffer[] = [Buffer.from("%PDF-1.4\n", "latin1")];
  let length = chunks[0].length;
  const offsets: number[] = [0];
  for (let i = 0; i < objects.length; i++) {
    const objNum = i + 1;
    offsets.push(length);
    const obj = objects[i];
    const header = Buffer.from(`${objNum} 0 obj\n`, "latin1");
    chunks.push(header);
    length += header.length;
    if (obj.isStream && obj.streamData) {
      let data = obj.streamData;
      if (enc) data = rc4(objectKey(enc.key, objNum, 0), data);
      const dict = Buffer.from(`<< /Length ${data.length} >>\nstream\n`, "latin1");
      const tail = Buffer.from("\nendstream\nendobj\n", "latin1");
      chunks.push(dict, data, tail);
      length += dict.length + data.length + tail.length;
    } else {
      const tail = Buffer.from("\nendobj\n", "latin1");
      chunks.push(obj.body, tail);
      length += obj.body.length + tail.length;
    }
  }
  const xrefPos = length;
  let trailer = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    trailer += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  trailer += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R /ID [<${fileId.toString("hex")}> <${fileId.toString("hex")}>]`;
  if (enc) trailer += ` /Encrypt ${encryptId} 0 R`;
  trailer += ` >>\nstartxref\n${xrefPos}\n%%EOF`;
  chunks.push(Buffer.from(trailer, "latin1"));
  return Buffer.concat(chunks);
}

/* ---------------- Statement fixtures ---------------- */

function line(y: number, cells: [number, string][], size = 8): TextSpec[] {
  return cells.map(([x, text]) => ({ x, y, size, text }));
}

export function sbiFixture(opts: { tamperBalance?: boolean; twoPages?: boolean } = {}): Buffer {
  const header: [number, string][] = [
    [40, "Txn Date"], [105, "Value Date"], [165, "Description"], [330, "Ref No./Cheque No."],
    [400, "Debit"], [455, "Credit"], [505, "Balance"],
  ];
  const rows: [number, string][][] = [
    [[40, "01 Apr 2024"], [105, "01 Apr 2024"], [165, "UPI/SWIGGY/402312"], [330, "402312"], [400, "450.00"], [505, "9,550.00"]],
    [[40, "03 Apr 2024"], [105, "03 Apr 2024"], [165, "NEFT SALARY ACME PVT LTD"], [330, "998877"], [455, "50,000.00"], [505, "59,550.00"]],
    [[40, "05 Apr 2024"], [105, "05 Apr 2024"], [165, "ATM CASH WDL SBI ATM"], [330, "112233"], [400, "5,000.00"], [505, "54,550.00"]],
    [[40, "10 Apr 2024"], [105, "10 Apr 2024"], [165, "UPI/AMAZON/778899"], [330, "778899"], [400, "1,299.00"], [505, opts.tamperBalance ? "53,751.00" : "53,251.00"]],
    [[40, "15 Apr 2024"], [105, "15 Apr 2024"], [165, "IMPS RENT PAYMENT"], [330, "445566"], [400, "12,000.00"], [505, "41,251.00"]],
    [[40, "20 Apr 2024"], [105, "20 Apr 2024"], [165, "INT CREDIT QTR"], [330, "667788"], [455, "1,250.50"], [505, "42,501.50"]],
  ];
  const meta: TextSpec[] = [
    { x: 40, y: 810, size: 14, text: "State Bank of India" },
    ...line(795, [[40, "Account Holder: RAMESH KUMAR"]], 9),
    ...line(782, [[40, "Account No: 12345678901"]], 9),
    ...line(769, [[40, "IFSC: SBIN0123456"]], 9),
    ...line(756, [[40, "Statement Period: 01 Apr 2024 to 30 Apr 2024"]], 9),
    ...line(743, [[40, "Currency: INR"]], 9),
    ...line(730, [[40, "Opening Balance"], [505, "10,000.00"]], 9),
  ];
  const headerY = 705;
  const rowYs = [688, 674, 660, 646, 632, 618];
  if (!opts.twoPages) {
    const page: TextSpec[] = [...meta, ...line(headerY, header)];
    rows.forEach((r, i) => page.push(...line(rowYs[i], r)));
    page.push(...line(600, [[40, "Closing Balance"], [505, "42,501.50"]], 9));
    return buildPdf([{ texts: page }]);
  }
  const page1: TextSpec[] = [...meta, ...line(headerY, header)];
  rows.slice(0, 3).forEach((r, i) => page1.push(...line(rowYs[i], r)));
  const page2: TextSpec[] = [...line(810, [[40, "State Bank of India (continued)"]], 11), ...line(790, header)];
  rows.slice(3).forEach((r, i) => page2.push(...line(773 - i * 14, r)));
  page2.push(...line(720, [[40, "Closing Balance"], [505, "42,501.50"]], 9));
  return buildPdf([{ texts: page1 }, { texts: page2 }]);
}

export function hdfcFixture(): Buffer {
  const header: [number, string][] = [
    [40, "Date"], [95, "Narration"], [270, "Chq./Ref.No."], [340, "Value Dt"],
    [395, "Withdrawal Amt."], [465, "Deposit Amt."], [525, "Closing Balance"],
  ];
  const page: TextSpec[] = [
    { x: 40, y: 810, size: 14, text: "HDFC Bank" },
    ...line(795, [[40, "Account No: 50100234567890"]], 9),
    ...line(782, [[40, "Statement Period: 01/04/2024 to 30/04/2024"]], 9),
    ...line(769, [[40, "Opening Balance"], [525, "25,000.00"]], 9),
    ...line(745, header),
    ...line(728, [[40, "02/04/24"], [95, "UPI-ZOMATO ORDER"], [270, "409812345678"], [340, "02/04/24"], [395, "620.00"], [525, "24,380.00"]]),
    ...line(714, [[40, "04/04/24"], [95, "SALARY CREDIT TECHCORP"], [270, "NEFT000123"], [340, "04/04/24"], [465, "75,000.00"], [525, "99,380.00"]]),
    ...line(700, [[40, "08/04/24"], [95, "ACH DEBIT HDFC ERGO"], [270, "ACH9988"], [340, "08/04/24"], [395, "2,450.00"], [525, "96,930.00"]]),
    // Wrapped narration: second line has description only
    ...line(686, [[40, "12/04/24"], [95, "POS 445566 AMAZON SELLER"], [270, "445566"], [340, "12/04/24"], [395, "3,999.00"], [525, "92,931.00"]]),
    ...line(672, [[95, "SERVICES MUMBAI"]]),
    ...line(658, [[40, "18/04/24"], [95, "FD INTEREST CREDIT"], [270, "FDINT2024"], [340, "18/04/24"], [465, "1,540.25"], [525, "94,471.25"]]),
    ...line(640, [[40, "Closing Balance"], [525, "94,471.25"]], 9),
  ];
  return buildPdf([{ texts: page }]);
}

export function iciciFixture(): Buffer {
  const header: [number, string][] = [
    [40, "S.No."], [75, "Transaction Date"], [150, "Cheque Number"], [215, "Transaction Remarks"],
    [350, "Withdrawal Amount (INR)"], [435, "Deposit Amount (INR)"], [515, "Balance (INR)"],
  ];
  const page: TextSpec[] = [
    { x: 40, y: 810, size: 14, text: "ICICI Bank" },
    ...line(795, [[40, "Account Number: 000405012345"]], 9),
    ...line(770, header),
    ...line(753, [[40, "1"], [75, "01/04/2024"], [215, "UPI/9876543210/Paytm"], [350, "999.00"], [515, "14,001.00"]]),
    ...line(739, [[40, "2"], [75, "06/04/2024"], [215, "NEFT-ICICN240406-SALARY"], [435, "60,000.00"], [515, "74,001.00"]]),
    ...line(725, [[40, "3"], [75, "11/04/2024"], [215, "BIL/ONL/BookMyShow"], [350, "850.50"], [515, "73,150.50"]]),
    ...line(711, [[40, "4"], [75, "22/04/2024"], [215, "MMT/IMPS/Transfer to savings"], [350, "10,000.00"], [515, "63,150.50"]]),
  ];
  // Opening balance implied: 14,001 + 999 = 15,000
  return buildPdf([{ texts: page }]);
}

export function usdFixture(): Buffer {
  const header: [number, string][] = [
    [40, "Date"], [110, "Description"], [330, "Debit"], [400, "Credit"], [470, "Balance"],
  ];
  const page: TextSpec[] = [
    { x: 40, y: 810, size: 14, text: "Chase Bank" },
    ...line(795, [[40, "Account Number: 987654321"]], 9),
    ...line(782, [[40, "Currency: USD"]], 9),
    ...line(769, [[40, "Opening Balance"], [470, "$2,000.00"]], 9),
    ...line(745, header),
    ...line(728, [[40, "04/02/2024"], [110, "STARBUCKS COFFEE"], [330, "$6.50"], [470, "$1,993.50"]]),
    ...line(714, [[40, "04/05/2024"], [110, "PAYROLL ACME INC"], [400, "$3,200.00"], [470, "$5,193.50"]]),
    ...line(700, [[40, "04/09/2024"], [110, "AMAZON.COM PURCHASE"], [330, "$129.99"], [470, "$5,063.51"]]),
    ...line(686, [[40, "04/15/2024"], [110, "RENT PAYMENT"], [330, "$1,500.00"], [470, "$3,563.51"]]),
  ];
  return buildPdf([{ texts: page }]);
}

export function eurFixture(): Buffer {
  const header: [number, string][] = [
    [40, "Date"], [110, "Description"], [330, "Debit"], [400, "Credit"], [470, "Balance"],
  ];
  const page: TextSpec[] = [
    { x: 40, y: 810, size: 14, text: "Deutsche Bank" },
    ...line(795, [[40, "Currency: EUR"]], 9),
    ...line(782, [[40, "Opening Balance"], [470, "5.000,00"]], 9),
    ...line(758, header),
    ...line(741, [[40, "02.04.2024"], [110, "REWE SUPERMARKT"], [330, "84,30"], [470, "4.915,70"]]),
    ...line(727, [[40, "05.04.2024"], [110, "GEHALT GMBH"], [400, "2.800,00"], [470, "7.715,70"]]),
    ...line(713, [[40, "09.04.2024"], [110, "MIETE APRIL"], [330, "950,00"], [470, "6.765,70"]]),
  ];
  return buildPdf([{ texts: page }]);
}

export function imageOnlyFixture(): Buffer {
  // No text at all — just drawn rectangles (simulates a scanned page)
  const rawOps = [
    "0.85 g 40 700 515 90 re f",
    "0.6 g 40 560 515 120 re f",
    "0.75 g 40 420 515 120 re f",
    "0.5 g 40 280 515 120 re f",
    "0 g 40 740 m 555 740 l S",
    "0 g 40 600 m 555 600 l S",
  ].join("\n");
  return buildPdf([{ rawOps }]);
}
