/**
 * StatementAI's own non-AI bank statement parser.
 *
 * Converts digital (text-based) bank statement PDFs into the exact same
 * response shape the Gemini path produces — with zero AI API calls.
 * Scanned/image PDFs (no extractable text) are NOT handled here; the
 * caller falls back to the existing Gemini path for those.
 *
 * Pure TypeScript, no dependencies. Input is positioned text items
 * (from pdfjs, client- or server-side) or plain line-structured text.
 */

export interface PdfTextItem {
  page: number;
  x: number; // left edge, PDF points
  y: number; // baseline, PDF points (origin bottom-left)
  width: number;
  height: number;
  str: string;
}

export interface ParsedTransaction {
  id: string;
  date: string; // YYYY-MM-DD
  description: string;
  category: string;
  reference: string;
  deposit: number | null;
  withdrawal: number | null;
  balance: number;
}

export interface ParsedStatement {
  bankName: string;
  accountHolderName: string;
  accountNumber: string;
  ifscSwift: string;
  statementPeriod: string;
  startingBalance: number;
  endingBalance: number;
  totalDeposits: number;
  totalWithdrawals: number;
  currency: string;
  transactionsCount: number;
  transactions: ParsedTransaction[];
  /** Honest verification flag: true only when balances actually reconcile. */
  reconciled: boolean;
  engine: "parser";
  parserWarnings: string[];
}

/* ------------------------------------------------------------------ */
/* Amount parsing                                                      */
/* ------------------------------------------------------------------ */

export interface ParsedAmount {
  value: number;
  drCr: "Dr" | "Cr" | null;
}

/**
 * Parse a money token in Indian (1,00,000.00), western (100,000.00) or
 * European (1.234,56) grouping, with optional currency symbols/codes,
 * Cr/Dr markers, parentheses negatives and trailing minus.
 * Returns null when the token is not a plausible amount.
 */
export function parseAmount(raw: string): ParsedAmount | null {
  if (raw == null) return null;
  let s = String(raw).trim();
  if (!s) return null;

  let drCr: "Dr" | "Cr" | null = null;
  const drCrMatch = s.match(/(?:^|\s)(cr|dr)\.?\s*$/i) || s.match(/^(cr|dr)\.?\s+/i);
  if (drCrMatch) {
    drCr = drCrMatch[1].toLowerCase() === "cr" ? "Cr" : "Dr";
    s = s.replace(/(?:^|\s)(cr|dr)\.?\s*$/i, "").replace(/^(cr|dr)\.?\s+/i, "").trim();
  }

  let negative = false;
  if (/^\(.*\)$/.test(s)) {
    negative = true;
    s = s.slice(1, -1).trim();
  }
  if (s.endsWith("-")) {
    negative = true;
    s = s.slice(0, -1).trim();
  }
  if (s.startsWith("-") || s.startsWith("+")) {
    negative = s.startsWith("-");
    s = s.slice(1).trim();
  }

  // Strip currency symbols / codes and spaces
  s = s
    .replace(/[₹$€£¥]/g, "")
    .replace(/\b(?:rs\.?|inr|usd|eur|gbp|aed|jpy|cad|aud|sgd|chf|cny)\b/gi, "")
    .replace(/\s+/g, "")
    .trim();

  if (!/^[\d.,]+$/.test(s) || !/\d/.test(s)) return null;

  let numStr: string;
  if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(s)) {
    // European: 1.234.567,89
    numStr = s.replace(/\./g, "").replace(",", ".");
  } else if (s.includes(",") && s.includes(".") && s.lastIndexOf(",") > s.lastIndexOf(".")) {
    // Decimal comma with dot grouping: 1.234,56 (loose)
    numStr = s.replace(/\./g, "").replace(",", ".");
  } else if (/^\d+,\d{1,2}$/.test(s)) {
    // Plain decimal comma: 1234,56
    numStr = s.replace(",", ".");
  } else {
    // Indian / western grouping: commas are thousand separators
    numStr = s.replace(/,/g, "");
  }

  const value = parseFloat(numStr);
  if (isNaN(value)) return null;
  return { value: negative ? -value : value, drCr };
}

/** True when a token looks like a money amount (has a decimal part or grouping). */
function looksLikeAmount(token: string): boolean {
  const t = token.trim();
  if (!/\d/.test(t)) return false;
  // Must contain a decimal separator with 2 digits, or grouping commas,
  // or be a plain number that parseAmount accepts.
  if (/[\d][.,]\d{2}\b/.test(t)) return parseAmount(t) !== null;
  if (/^\d{1,3}(,\d{2,3})+(\.\d{1,2})?$/.test(t.replace(/[₹$€£¥]/g, ""))) return true;
  return parseAmount(t) !== null && /^[\d.,]+$/.test(t.replace(/[₹$€£¥\s]/g, ""));
}

/* ------------------------------------------------------------------ */
/* Date parsing                                                        */
/* ------------------------------------------------------------------ */

const MONTHS: Record<string, number> = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
  jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12,
};

function toIso(y: number, m: number, d: number): string | null {
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function expandYear(y: number): number {
  if (y < 100) return y >= 70 ? 1900 + y : 2000 + y;
  return y;
}

export interface DateParseOptions {
  /** "DMY" (India/most of world) or "MDY" (US). Used only when ambiguous. */
  order?: "DMY" | "MDY";
  /** Year to assume for year-less dates (dd/mm). */
  defaultYear?: number;
}

/** Parse a date token into ISO YYYY-MM-DD. Returns null if not a date. */
export function parseDateToken(raw: string, opts: DateParseOptions = {}): string | null {
  if (!raw) return null;
  const s = raw.trim().replace(/,/g, " ").replace(/\s+/g, " ");

  // ISO: 2024-04-01
  let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  if (m) return toIso(+m[1], +m[2], +m[3]);

  // 01 Apr 2024 / 01-Apr-24 / 01 Apr, 2024
  m = s.match(/^(\d{1,2})[\s\-/]([A-Za-z]{3,9})[\s\-/](\d{2,4})$/);
  if (m && MONTHS[m[2].toLowerCase()]) return toIso(expandYear(+m[3]), MONTHS[m[2].toLowerCase()], +m[1]);

  // Apr 01 2024
  m = s.match(/^([A-Za-z]{3,9})[\s\-/](\d{1,2})[\s\-/](\d{2,4})$/);
  if (m && MONTHS[m[1].toLowerCase()]) return toIso(expandYear(+m[3]), MONTHS[m[1].toLowerCase()], +m[2]);

  // 01-Apr (no year)
  m = s.match(/^(\d{1,2})[\s\-/]([A-Za-z]{3,9})$/);
  if (m && MONTHS[m[2].toLowerCase()] && opts.defaultYear) {
    return toIso(opts.defaultYear, MONTHS[m[2].toLowerCase()], +m[1]);
  }

  // Numeric: 01/04/2024, 01-04-24, 01.04.2024
  m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})$/);
  if (m) {
    const a = +m[1], b = +m[2], y = expandYear(+m[3]);
    if (a > 12 && b <= 12) return toIso(y, b, a); // must be DMY
    if (b > 12 && a <= 12) return toIso(y, a, b); // must be MDY
    if ((opts.order || "DMY") === "MDY") return toIso(y, a, b);
    return toIso(y, b, a);
  }

  // Numeric no year: 01/04
  m = s.match(/^(\d{1,2})[-/.](\d{1,2})$/);
  if (m && opts.defaultYear) {
    const a = +m[1], b = +m[2];
    if (a > 12 && b <= 12) return toIso(opts.defaultYear, b, a);
    if (b > 12 && a <= 12) return toIso(opts.defaultYear, a, b);
    if ((opts.order || "DMY") === "MDY") return toIso(opts.defaultYear, a, b);
    return toIso(opts.defaultYear, b, a);
  }

  return null;
}

/** Extract a date from a cell that may contain extra tokens (e.g. a serial number merged into the date column). */
export function extractDateFromCell(cellText: string, opts: DateParseOptions = {}): string | null {
  if (!cellText) return null;
  const direct = parseDateToken(cellText, opts);
  if (direct) return direct;
  const patterns = [
    /\d{4}[-/]\d{1,2}[-/]\d{1,2}/,
    /\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}/,
    /\d{1,2}[\s\-][A-Za-z]{3,9}[\s\-]\d{2,4}/,
    /[A-Za-z]{3,9}\s\d{1,2},?\s\d{4}/,
    /\d{1,2}[\s\-][A-Za-z]{3,9}/,
    /\d{1,2}[-/.]\d{1,2}/,
  ];
  for (const re of patterns) {
    const m = cellText.match(re);
    if (m) {
      const parsed = parseDateToken(m[0], opts);
      if (parsed) return parsed;
    }
  }
  return null;
}

/** Regex source matching a date at the start of a string (for line anchoring). */
const DATE_AT_START =
  /^(\d{4}[-/]\d{1,2}[-/]\d{1,2}|\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}|\d{1,2}[\s\-][A-Za-z]{3,9}[\s\-]\d{2,4}|[A-Za-z]{3,9}\s\d{1,2},?\s\d{4}|\d{1,2}[-/.]\d{1,2}|\d{1,2}[\s\-][A-Za-z]{3,9})\b/;

/* ------------------------------------------------------------------ */
/* Currency detection                                                  */
/* ------------------------------------------------------------------ */

const SYMBOL_TO_CODE: Record<string, string> = {
  "₹": "INR", "$": "USD", "€": "EUR", "£": "GBP", "¥": "JPY",
};

const CURRENCY_CODES = ["INR", "USD", "EUR", "GBP", "AED", "JPY", "CAD", "AUD", "SGD", "CHF", "CNY", "SAR", "QAR", "KWD", "PKR", "BDT", "NPR", "LKR", "MYR", "THB", "ZAR", "NZD", "HKD"];

/**
 * Detect the statement currency from symbols/codes actually present in
 * the document. Never blindly assumes INR — bank-profile default is
 * only used as a last resort and is reported as a warning by callers.
 */
export function detectCurrency(fullText: string, bankDefault?: string): { code: string; confident: boolean } {
  // 1) Explicit "Currency: INR" style
  const explicit = fullText.match(/currency\s*[:\-]?\s*([A-Z]{3})\b/i);
  if (explicit && CURRENCY_CODES.includes(explicit[1].toUpperCase())) {
    return { code: explicit[1].toUpperCase(), confident: true };
  }
  // 2) Header parenthetical: "Amount (INR)", "Balance (USD)"
  const paren = fullText.match(/\((INR|USD|EUR|GBP|AED|JPY|CAD|AUD|SGD|CHF|CNY|SAR|QAR|KWD|PKR|BDT|NPR|LKR|MYR|THB|ZAR|NZD|HKD)\)/i);
  if (paren) return { code: paren[1].toUpperCase(), confident: true };
  // 3) Symbol frequency
  const counts: Record<string, number> = {};
  for (const ch of fullText) {
    const code = SYMBOL_TO_CODE[ch];
    if (code) counts[code] = (counts[code] || 0) + 1;
  }
  const rsCount = (fullText.match(/\bRs\.?\b/g) || []).length;
  if (rsCount > 0) counts["INR"] = (counts["INR"] || 0) + rsCount;
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  if (top && top[1] >= 2) return { code: top[0], confident: true };
  // 4) ISO code mentions
  for (const code of CURRENCY_CODES) {
    const n = (fullText.match(new RegExp(`\\b${code}\\b`, "g")) || []).length;
    if (n >= 2) return { code, confident: true };
  }
  if (top) return { code: top[0], confident: false };
  if (bankDefault) return { code: bankDefault, confident: false };
  return { code: "USD", confident: false };
}

/* ------------------------------------------------------------------ */
/* Bank profiles                                                       */
/* ------------------------------------------------------------------ */

export interface BankProfile {
  key: string;
  displayName: string;
  match: RegExp;
  defaultCurrency: string;
  dateOrder: "DMY" | "MDY";
  /** Extra header synonyms this bank uses, per column type. */
  headerHints?: Partial<Record<ColumnType, string[]>>;
}

type ColumnType = "date" | "valueDate" | "description" | "reference" | "debit" | "credit" | "amount" | "balance" | "drcr" | "ignore";

export const BANK_PROFILES: BankProfile[] = [
  {
    key: "sbi", displayName: "State Bank of India",
    match: /state bank of india|\bSBI\b/i, defaultCurrency: "INR", dateOrder: "DMY",
    headerHints: { date: ["txn date"], valueDate: ["value date"], reference: ["ref no", "cheque no", "ref no./cheque no."] },
  },
  {
    key: "hdfc", displayName: "HDFC Bank",
    match: /hdfc bank|\bHDFC\b/i, defaultCurrency: "INR", dateOrder: "DMY",
    headerHints: { description: ["narration"], reference: ["chq./ref.no.", "chq/ref no"], valueDate: ["value dt"], debit: ["withdrawal amt."], credit: ["deposit amt."], balance: ["closing balance"] },
  },
  {
    key: "icici", displayName: "ICICI Bank",
    match: /icici bank|\bICICI\b/i, defaultCurrency: "INR", dateOrder: "DMY",
    headerHints: { date: ["transaction date"], description: ["transaction remarks"], reference: ["cheque number"], debit: ["withdrawal amount"], credit: ["deposit amount"] },
  },
  {
    key: "axis", displayName: "Axis Bank",
    match: /axis bank/i, defaultCurrency: "INR", dateOrder: "DMY",
    headerHints: { date: ["tran date"], description: ["particulars"], reference: ["chq no"] },
  },
  {
    key: "pnb", displayName: "Punjab National Bank",
    match: /punjab national bank|\bPNB\b/i, defaultCurrency: "INR", dateOrder: "DMY",
    headerHints: { date: ["transaction date"], valueDate: ["value date"], debit: ["debit amount"], credit: ["credit amount"] },
  },
  {
    key: "kotak", displayName: "Kotak Mahindra Bank",
    match: /kotak mahindra|kotak bank/i, defaultCurrency: "INR", dateOrder: "DMY",
    headerHints: { reference: ["chq/ref no.", "chq/ref no"] },
  },
  {
    key: "bob", displayName: "Bank of Baroda",
    match: /bank of baroda/i, defaultCurrency: "INR", dateOrder: "DMY",
  },
  {
    key: "canara", displayName: "Canara Bank",
    match: /canara bank/i, defaultCurrency: "INR", dateOrder: "DMY",
  },
  {
    key: "union", displayName: "Union Bank of India",
    match: /union bank/i, defaultCurrency: "INR", dateOrder: "DMY",
  },
  {
    key: "idfc", displayName: "IDFC FIRST Bank",
    match: /idfc first/i, defaultCurrency: "INR", dateOrder: "DMY",
  },
  {
    key: "yesbank", displayName: "Yes Bank",
    match: /yes bank/i, defaultCurrency: "INR", dateOrder: "DMY",
  },
  {
    key: "indusind", displayName: "IndusInd Bank",
    match: /indusind/i, defaultCurrency: "INR", dateOrder: "DMY",
  },
  {
    key: "chase", displayName: "Chase",
    match: /jpmorgan chase|chase bank/i, defaultCurrency: "USD", dateOrder: "MDY",
  },
  {
    key: "boa", displayName: "Bank of America",
    match: /bank of america/i, defaultCurrency: "USD", dateOrder: "MDY",
  },
  {
    key: "wellsfargo", displayName: "Wells Fargo",
    match: /wells fargo/i, defaultCurrency: "USD", dateOrder: "MDY",
  },
  {
    key: "hsbc", displayName: "HSBC",
    match: /\bHSBC\b/i, defaultCurrency: "USD", dateOrder: "DMY",
  },
  {
    key: "barclays", displayName: "Barclays",
    match: /barclays/i, defaultCurrency: "GBP", dateOrder: "DMY",
  },
  {
    key: "citi", displayName: "Citibank",
    match: /citibank|citigroup/i, defaultCurrency: "USD", dateOrder: "MDY",
  },
];

function detectBank(fullText: string): BankProfile | null {
  for (const p of BANK_PROFILES) {
    if (p.match.test(fullText)) return p;
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Line building                                                       */
/* ------------------------------------------------------------------ */

interface Cell {
  text: string;
  x: number;
  width: number;
}

interface Line {
  page: number;
  y: number;
  cells: Cell[];
  text: string; // cells joined with single spaces
}

function buildLinesFromItems(items: PdfTextItem[]): Line[] {
  const clean = items.filter((it) => it.str && it.str.trim().length > 0);
  const byPage = new Map<number, PdfTextItem[]>();
  for (const it of clean) {
    if (!byPage.has(it.page)) byPage.set(it.page, []);
    byPage.get(it.page)!.push(it);
  }
  const lines: Line[] = [];
  const pages = [...byPage.keys()].sort((a, b) => a - b);
  for (const page of pages) {
    const pageItems = byPage.get(page)!.slice().sort((a, b) => b.y - a.y || a.x - b.x);
    let current: PdfTextItem[] = [];
    let currentY = NaN;
    const flush = () => {
      if (!current.length) return;
      const cells = current
        .slice()
        .sort((a, b) => a.x - b.x)
        .map((it) => ({ text: it.str.trim(), x: it.x, width: it.width }));
      lines.push({ page, y: currentY, cells, text: cells.map((c) => c.text).join(" ") });
      current = [];
    };
    for (const it of pageItems) {
      if (current.length === 0 || Math.abs(it.y - currentY) <= 2.5) {
        if (current.length === 0) currentY = it.y;
        current.push(it);
      } else {
        flush();
        currentY = it.y;
        current.push(it);
      }
    }
    flush();
  }
  return lines;
}

/**
 * Build lines from plain text. Cells split on tabs or 2+ spaces, with
 * synthetic x positions (cellIndex * 1000) so the same column logic
 * applies. Flat single-blob text (legacy client) is first split on
 * date anchors.
 */
function buildLinesFromText(text: string): Line[] {
  let rawLines = text.split(/\r?\n/);
  const meaningful = rawLines.filter((l) => l.trim().length > 0 && !/^---\s*PAGE\s*\d+\s*---$/i.test(l.trim()));
  if (meaningful.length <= 3) {
    // Flat blob: insert line breaks before date-like tokens
    const joined = meaningful.join(" ");
    const split = joined
      .replace(new RegExp(`\\s+(${DATE_AT_START.source.slice(1)})(?=\\s)`, "g"), "\n$1")
      .split("\n");
    rawLines = split;
  }
  const lines: Line[] = [];
  let page = 1;
  for (const raw of rawLines) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const pageMarker = trimmed.match(/^---\s*PAGE\s*(\d+)\s*---$/i);
    if (pageMarker) {
      page = parseInt(pageMarker[1], 10);
      continue;
    }
    // Tab-delimited lines keep empty cells (column alignment matters);
    // space-delimited lines split on 2+ spaces.
    const parts = raw.includes("\t")
      ? raw.split("\t").map((p) => p.trim())
      : raw.split(/\s{2,}/).map((p) => p.trim()).filter((p) => p.length > 0);
    const cells: Cell[] = parts.map((p, i) => ({ text: p, x: i * 1000, width: 900 }));
    lines.push({ page, y: 0, cells, text: parts.join(" ") });
  }
  return lines;
}

/* ------------------------------------------------------------------ */
/* Header / column detection                                           */
/* ------------------------------------------------------------------ */

const HEADER_KEYWORDS: Record<Exclude<ColumnType, "ignore">, RegExp[]> = {
  date: [/^txn\s*date$/i, /^transaction\s*date$/i, /^tran\s*date$/i, /^posting\s*date$/i, /^date$/i],
  valueDate: [/^value\s*date$/i, /^value\s*dt$/i, /^valuedate$/i],
  description: [/^narration$/i, /^description$/i, /^particulars$/i, /^transaction\s*remarks$/i, /^remarks$/i, /^details$/i, /^transaction\s*details$/i, /^transaction$/i, /^memo$/i],
  reference: [/^ref\.?\s*no\.?$/i, /^chq\.?\/?ref\.?\s*no\.?$/i, /^cheque\s*(no\.?|number)$/i, /^chq\s*no\.?$/i, /^ref\s*no\.?\/cheque\s*no\.?$/i, /^reference$/i, /^utr$/i, /^instrument\s*id$/i],
  debit: [/^withdrawal(\s*amt\.?|\s*amount)?$/i, /^debit(\s*amt\.?|\s*amount)?$/i, /^dr\.?$/i, /^money\s*out$/i, /^paid\s*out$/i],
  credit: [/^deposit(\s*amt\.?|\s*amount)?$/i, /^credit(\s*amt\.?|\s*amount)?$/i, /^cr\.?$/i, /^money\s*in$/i, /^paid\s*in$/i],
  amount: [/^amount$/i, /^transaction\s*amount$/i, /^amt\.?$/i],
  balance: [/^(closing\s*)?balance$/i, /^running\s*balance$/i, /^bal\.?$/i, /^balance\s*\([a-z]{3}\)$/i],
  drcr: [/^(dr\/cr|cr\/dr)$/i, /^type$/i],
};

function classifyHeaderCell(text: string, profile: BankProfile | null): ColumnType | null {
  const t = text.trim().replace(/\s+/g, " ");
  // Strip trailing currency parenthetical: "Withdrawal Amount (INR)"
  const bare = t.replace(/\s*\([A-Za-z]{3}\)\s*$/, "").trim();
  const candidates = [t, bare];
  // Profile hints first (exact-ish match)
  if (profile?.headerHints) {
    for (const [type, hints] of Object.entries(profile.headerHints)) {
      for (const hint of hints || []) {
        if (candidates.some((c) => c.toLowerCase() === hint.toLowerCase())) return type as ColumnType;
      }
    }
  }
  for (const [type, regexes] of Object.entries(HEADER_KEYWORDS)) {
    for (const re of regexes) {
      if (candidates.some((c) => re.test(c))) return type as ColumnType;
    }
  }
  // Loose contains checks for compound headers
  const low = bare.toLowerCase();
  if (/\bwithdrawal\b/.test(low)) return "debit";
  if (/\bdeposit\b/.test(low)) return "credit";
  if (/\bbalance\b/.test(low)) return "balance";
  if (/\bnarration\b|\bparticulars\b|\bremarks\b/.test(low)) return "description";
  if (/\bdate\b/.test(low)) return /value/.test(low) ? "valueDate" : "date";
  if (/\bdebit\b/.test(low)) return "debit";
  if (/\bcredit\b/.test(low)) return "credit";
  if (/\bamount\b/.test(low)) return "amount";
  return null;
}

interface ColumnMap {
  // column type -> [xStart, xEnd)
  ranges: Partial<Record<ColumnType, [number, number]>>;
  headerLineIdx: number;
  headerPage: number;
}

/**
 * pdfjs sometimes merges two adjacent header cells into one text item
 * (e.g. "Deposit Amount (INR) Balance (INR)"). Split such merged cells
 * back into virtual cells with x interpolated by character offset, so
 * each column keeps its own position.
 */
const HEADER_PHRASES: [RegExp, ColumnType][] = [
  [/(withdrawal|debit)(\s*(amt\.?|amount))?(\s*\([A-Za-z]{3}\))?/gi, "debit"],
  [/(deposit|credit)(\s*(amt\.?|amount))?(\s*\([A-Za-z]{3}\))?/gi, "credit"],
  [/(closing\s*)?balance(\s*\([A-Za-z]{3}\))?/gi, "balance"],
  [/(value\s*date|value\s*dt)/gi, "valueDate"],
  [/(txn\s*date|transaction\s*date|tran\s*date|posting\s*date|date)/gi, "date"],
  [/(narration|particulars|transaction\s*remarks|remarks|description|transaction\s*details|details|memo)/gi, "description"],
  [/(chq\.?\/?ref\.?\s*no\.?|cheque\s*(no\.?|number)|ref\s*no\.?(\/cheque\s*no\.?)?|reference|utr)/gi, "reference"],
  [/(dr\/cr|cr\/dr)/gi, "drcr"],
  [/(transaction\s*amount|amount|amt\.?)/gi, "amount"],
];

function expandHeaderCells(cells: Cell[]): Cell[] {
  const out: Cell[] = [];
  for (const cell of cells) {
    const found: { type: ColumnType; index: number; text: string }[] = [];
    for (const [re, type] of HEADER_PHRASES) {
      re.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = re.exec(cell.text)) !== null) {
        // Skip "amount" matches that are part of a debit/credit phrase
        if (type === "amount" && found.some((f) => m!.index >= f.index && m!.index < f.index + f.text.length)) continue;
        if (!found.some((f) => f.type === type)) {
          found.push({ type, index: m.index, text: m[0] });
        }
      }
    }
    // Drop matches that overlap an earlier-kept match (e.g. "date" inside "Value Date")
    const nonOverlapping: typeof found = [];
    for (const f of found.sort((a, b) => a.index - b.index)) {
      const overlaps = nonOverlapping.some((k) => f.index < k.index + k.text.length && k.index < f.index + f.text.length);
      if (!overlaps) nonOverlapping.push(f);
    }
    if (nonOverlapping.length <= 1) {
      out.push(cell);
      continue;
    }
    found.length = 0;
    found.push(...nonOverlapping);
    const len = Math.max(cell.text.length, 1);
    for (const f of found.sort((a, b) => a.index - b.index)) {
      out.push({
        text: f.text,
        x: cell.x + (f.index / len) * cell.width,
        width: Math.max((f.text.length / len) * cell.width, 1),
      });
    }
  }
  return out;
}

function scoreHeaderLine(line: Line, profile: BankProfile | null): { score: number; types: Map<ColumnType, Cell> } {
  const types = new Map<ColumnType, Cell>();
  for (const cell of expandHeaderCells(line.cells)) {
    const type = classifyHeaderCell(cell.text, profile);
    if (type && !types.has(type)) types.set(type, cell);
  }
  let score = 0;
  if (types.has("date")) score += 3;
  if (types.has("debit") || types.has("credit") || types.has("amount")) score += 3;
  if (types.has("balance")) score += 2;
  if (types.has("description")) score += 2;
  if (types.has("reference")) score += 1;
  if (types.has("valueDate")) score += 1;
  if (types.has("drcr")) score += 1;
  return { score, types };
}

function findColumns(lines: Line[], profile: BankProfile | null): ColumnMap | null {
  let best: { idx: number; score: number; types: Map<ColumnType, Cell> } | null = null;
  for (let i = 0; i < lines.length; i++) {
    const { score, types } = scoreHeaderLine(lines[i], profile);
    // Try merging with the next line (two-row headers)
    let mergedTypes = types;
    let mergedScore = score;
    if (i + 1 < lines.length) {
      const next = scoreHeaderLine(lines[i + 1], profile);
      if (next.score > 0 && next.score <= 4) {
        mergedTypes = new Map(types);
        for (const [t, c] of next.types) if (!mergedTypes.has(t)) mergedTypes.set(t, c);
        mergedScore = scoreHeaderLine(
          { page: lines[i].page, y: lines[i].y, cells: [...mergedTypes.values()], text: "" },
          profile
        ).score;
      }
    }
    const hasMoney = mergedTypes.has("debit") || mergedTypes.has("credit") || mergedTypes.has("amount");
    if (mergedTypes.has("date") && hasMoney && mergedScore >= 6) {
      if (!best || mergedScore > best.score) best = { idx: i, score: mergedScore, types: mergedTypes };
      if (mergedScore >= 10) break; // strong enough, take the first
    }
  }
  if (!best) return null;

  // Build x-ranges from header cell centers, boundaries at midpoints.
  const entries = [...best.types.entries()]
    .map(([type, cell]) => ({ type, center: cell.x + cell.width / 2, x: cell.x }))
    .sort((a, b) => a.center - b.center);
  const ranges: Partial<Record<ColumnType, [number, number]>> = {};
  for (let i = 0; i < entries.length; i++) {
    const start = i === 0 ? -Infinity : (entries[i - 1].center + entries[i].center) / 2;
    const end = i === entries.length - 1 ? Infinity : (entries[i].center + entries[i + 1].center) / 2;
    ranges[entries[i].type] = [start, end];
  }
  return { ranges, headerLineIdx: best.idx, headerPage: lines[best.idx].page };
}

function cellForColumn(line: Line, ranges: Partial<Record<ColumnType, [number, number]>>, type: ColumnType): string {
  const range = ranges[type];
  if (!range) return "";
  const parts: string[] = [];
  for (const cell of line.cells) {
    const center = cell.x + cell.width / 2;
    if (center >= range[0] && center < range[1]) parts.push(cell.text);
  }
  return parts.join(" ").trim();
}

/* ------------------------------------------------------------------ */
/* Categorization (matches the Gemini path's category list)            */
/* ------------------------------------------------------------------ */

const CATEGORY_RULES: [RegExp, string][] = [
  [/\bsalary\b|\bpayroll\b/i, "Salaries & Wages"],
  [/\brent\b/i, "Rent & Lease"],
  [/swiggy|zomato|restaurant|cafe|coffee|dominos|mcdonald|pizza|burger/i, "Meals & Entertainment"],
  [/uber|ola\b|irctc|flight|airline|petrol|diesel|fuel|toll|metro|railway/i, "Travel & Transport"],
  [/electricity|broadband|recharge|bill\s*payment|jio|airtel|vodafone|water\s*bill|gas\s*bill/i, "Utilities"],
  [/\baws\b|azure|google\s*cloud|github|vercel|microsoft|adobe|hosting|domain/i, "Software & Hosting"],
  [/google\s*ads|facebook\s*ads|meta\s*ads|advertis/i, "Advertising & Marketing"],
  [/\bcharges?\b|\bfee\b|sms\s*charges|atm\s*fee|interest\s*charged|penalty|gst\s*on/i, "Bank Fees"],
  [/amazon|flipkart|stationery|office/i, "Office Operations"],
  [/\bca\b|chartered|legal|consult|audit|advocate/i, "Professional Services"],
  [/invoice|sales|revenue/i, "Revenue"],
];

function categorize(description: string): string {
  for (const [re, cat] of CATEGORY_RULES) {
    if (re.test(description)) return cat;
  }
  return "Miscellaneous";
}

/* ------------------------------------------------------------------ */
/* Metadata extraction                                                 */
/* ------------------------------------------------------------------ */

interface Metadata {
  bankName: string;
  accountHolderName: string;
  accountNumber: string;
  ifscSwift: string;
  statementPeriod: string;
  openingBalance: number | null;
  closingBalance: number | null;
}

function extractMetadata(lines: Line[], fullText: string, profile: BankProfile | null): Metadata {
  const meta: Metadata = {
    bankName: profile?.displayName || "Bank Statement",
    accountHolderName: "",
    accountNumber: "",
    ifscSwift: "",
    statementPeriod: "",
    openingBalance: null,
    closingBalance: null,
  };

  if (!profile) {
    // First prominent line that looks like a bank name
    for (const line of lines.slice(0, 8)) {
      if (/bank/i.test(line.text) && line.text.length < 60) {
        meta.bankName = line.text.replace(/\s+/g, " ").trim();
        break;
      }
    }
  }

  const accMatch = fullText.match(/(?:account\s*(?:no|number)|a\/c\s*(?:no|number)?|acct\.?\s*(?:no|number)?)\s*[:\-]?\s*([0-9Xx*][0-9Xx*\-\s]{5,24})/i);
  if (accMatch) meta.accountNumber = accMatch[1].replace(/\s+/g, " ").trim();

  const ifscMatch = fullText.match(/\b[A-Z]{4}0[A-Z0-9]{6}\b/);
  if (ifscMatch) meta.ifscSwift = ifscMatch[0];
  else {
    const swiftMatch = fullText.match(/swift\s*(?:code)?\s*[:\-]?\s*([A-Z]{6}[A-Z0-9]{2}(?:[A-Z0-9]{3})?)/i);
    if (swiftMatch) meta.ifscSwift = swiftMatch[1].toUpperCase();
  }

  const holderMatch = fullText.match(/(?:account\s*holder|customer\s*name|name\s*of\s*(?:the\s*)?account\s*holder)\s*[:\-]\s*([A-Za-z][A-Za-z .]{2,50})/i);
  if (holderMatch) meta.accountHolderName = holderMatch[1].trim();

  const periodMatch = fullText.match(/(?:statement\s*period|period)\s*[:\-]?\s*([0-9A-Za-z ,/\-]{8,60}?\d{4})/i);
  if (periodMatch) meta.statementPeriod = periodMatch[1].replace(/\s+/g, " ").trim();

  for (const line of lines) {
    const t = line.text;
    if (meta.openingBalance === null && /(opening\s*balance|balance\s*b\/f|brought\s*forward|opening\s*bal\.?)/i.test(t)) {
      const amt = extractLastAmount(t);
      if (amt !== null) meta.openingBalance = amt;
    }
    if (/(closing\s*balance|balance\s*c\/f|carried\s*forward|closing\s*bal\.?)/i.test(t)) {
      const amt = extractLastAmount(t);
      if (amt !== null) meta.closingBalance = amt;
    }
  }
  return meta;
}

function extractLastAmount(text: string): number | null {
  const tokens = text.match(/[\d][\d.,]*\d(?:\s*(?:Cr|Dr)\.?)?/gi) || [];
  for (let i = tokens.length - 1; i >= 0; i--) {
    const parsed = parseAmount(tokens[i]);
    if (parsed && Math.abs(parsed.value) > 0) return parsed.value;
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Row parsing                                                         */
/* ------------------------------------------------------------------ */

interface RawRow {
  date: string;
  description: string;
  reference: string;
  debit: number | null;
  credit: number | null;
  balance: number | null;
  balanceDr: boolean;
}

const SKIP_LINE = /(opening\s*balance|closing\s*balance|balance\s*b\/f|balance\s*c\/f|brought\s*forward|carried\s*forward|total\s*(debit|credit|withdrawal|deposit)|page\s*\d+\s*of\s*\d+|statement\s*summary|this\s*is\s*a\s*computer|generated\s*statement|end\s*of\s*statement)/i;

function isHeaderRepeat(line: Line, profile: BankProfile | null): boolean {
  const { score, types } = scoreHeaderLine(line, profile);
  return score >= 6 && types.has("date");
}

function parseRowsWithColumns(
  lines: Line[],
  columns: ColumnMap,
  profile: BankProfile | null,
  dateOpts: DateParseOptions
): RawRow[] {
  const rows: RawRow[] = [];
  const { ranges } = columns;
  const hasDebitCredit = !!(ranges.debit || ranges.credit);
  const hasAmount = !!ranges.amount;

  for (let i = columns.headerLineIdx + 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.text.trim()) continue;
    if (isHeaderRepeat(line, profile)) continue; // repeated header on later pages
    if (SKIP_LINE.test(line.text)) continue;

    const dateCell = cellForColumn(line, ranges, "date");
    const isoDate = dateCell ? extractDateFromCell(dateCell, dateOpts) : null;

    const descCell = cellForColumn(line, ranges, "description");
    const refCell = cellForColumn(line, ranges, "reference");

    let debit: number | null = null;
    let credit: number | null = null;
    let balance: number | null = null;
    let balanceDr = false;

    if (hasDebitCredit) {
      const d = parseAmount(cellForColumn(line, ranges, "debit"));
      if (d && d.value !== 0) debit = Math.abs(d.value);
      const c = parseAmount(cellForColumn(line, ranges, "credit"));
      if (c && c.value !== 0) credit = Math.abs(c.value);
    } else if (hasAmount) {
      const a = parseAmount(cellForColumn(line, ranges, "amount"));
      const marker = cellForColumn(line, ranges, "drcr").toLowerCase();
      if (a && a.value !== 0) {
        const dir = a.drCr || (marker.includes("dr") ? "Dr" : marker.includes("cr") ? "Cr" : null);
        if (dir === "Dr") debit = Math.abs(a.value);
        else if (dir === "Cr") credit = Math.abs(a.value);
        else if (a.value < 0) debit = Math.abs(a.value);
        else credit = a.value; // provisional; fixed by balance delta later
      }
    }

    const balParsed = parseAmount(cellForColumn(line, ranges, "balance"));
    if (balParsed) {
      balance = balParsed.value;
      if (balParsed.drCr === "Dr") {
        balanceDr = true;
        balance = -Math.abs(balance);
      }
    }

    if (isoDate && (debit !== null || credit !== null || balance !== null)) {
      rows.push({
        date: isoDate,
        description: descCell || "Bank Transaction",
        reference: refCell || "",
        debit,
        credit,
        balance,
        balanceDr,
      });
    } else if (isoDate && descCell && debit === null && credit === null && balance === null) {
      // Date + description but no money: could be a wrapped row start; keep as pending description
      rows.push({ date: isoDate, description: descCell, reference: refCell || "", debit: null, credit: null, balance: null, balanceDr: false });
    } else if (!isoDate && rows.length > 0 && descCell && debit === null && credit === null && balance === null) {
      // Continuation of previous description (wrapped narration)
      const prev = rows[rows.length - 1];
      if (prev) prev.description = `${prev.description} ${descCell}`.replace(/\s+/g, " ").trim();
    }
  }

  // Drop rows that never got money (wrapped-row artefacts), merging their text upward
  const cleaned: RawRow[] = [];
  for (const row of rows) {
    if (row.debit === null && row.credit === null && row.balance === null) {
      const prev = cleaned[cleaned.length - 1];
      if (prev && prev.date === row.date) {
        prev.description = `${prev.description} ${row.description}`.replace(/\s+/g, " ").trim();
        continue;
      }
      if (prev) {
        prev.description = `${prev.description} ${row.description}`.replace(/\s+/g, " ").trim();
        continue;
      }
      continue;
    }
    cleaned.push(row);
  }
  return cleaned;
}

/** Generic fallback: date-anchored lines, trailing amounts. */
function parseRowsGeneric(lines: Line[], dateOpts: DateParseOptions): RawRow[] {
  const rows: RawRow[] = [];
  for (const line of lines) {
    const text = line.text.trim();
    if (!text || SKIP_LINE.test(text)) continue;
    const dateMatch = text.match(DATE_AT_START);
    if (!dateMatch) {
      // Continuation line
      if (rows.length > 0 && !/\d[.,]\d{2}/.test(text)) {
        const prev = rows[rows.length - 1];
        prev.description = `${prev.description} ${text}`.replace(/\s+/g, " ").trim();
      }
      continue;
    }
    const isoDate = parseDateToken(dateMatch[1], dateOpts);
    if (!isoDate) continue;
    let rest = text.slice(dateMatch[0].length).trim();

    // Trailing amounts: collect money tokens from the end
    const amountTokens: { token: string; parsed: ParsedAmount }[] = [];
    let guard = 0;
    while (guard++ < 4) {
      const tail = rest.match(/([₹$€£¥]?\s*[\d][\d.,]*\d(?:\s*(?:Cr|Dr)\.?)?|\([\d.,]+\))\s*$/i);
      if (!tail) break;
      const parsed = parseAmount(tail[1]);
      if (!parsed || !looksLikeAmount(tail[1])) break;
      amountTokens.unshift({ token: tail[1], parsed });
      rest = rest.slice(0, rest.length - tail[0].length).trim();
    }
    if (amountTokens.length === 0) continue;

    let debit: number | null = null;
    let credit: number | null = null;
    let balance: number | null = null;
    let balanceDr = false;

    if (amountTokens.length >= 2) {
      const balTok = amountTokens[amountTokens.length - 1].parsed;
      balance = balTok.value;
      if (balTok.drCr === "Dr") { balanceDr = true; balance = -Math.abs(balance); }
      const amtTok = amountTokens[amountTokens.length - 2].parsed;
      if (amtTok.drCr === "Dr") debit = Math.abs(amtTok.value);
      else if (amtTok.drCr === "Cr") credit = Math.abs(amtTok.value);
      else if (amtTok.value < 0) debit = Math.abs(amtTok.value);
      else credit = amtTok.value; // provisional; fixed by balance delta
    } else {
      const amtTok = amountTokens[0].parsed;
      if (amtTok.drCr === "Dr") debit = Math.abs(amtTok.value);
      else if (amtTok.drCr === "Cr") credit = Math.abs(amtTok.value);
      else if (amtTok.value < 0) debit = Math.abs(amtTok.value);
      else credit = amtTok.value;
    }

    rows.push({
      date: isoDate,
      description: rest.replace(/\s+/g, " ").trim() || "Bank Transaction",
      reference: "",
      debit,
      credit,
      balance,
      balanceDr,
    });
  }
  return rows;
}

/**
 * Fix provisional credit/debit direction using balance deltas where
 * balances are present (single-amount-column statements).
 */
function fixDirectionsByBalance(rows: RawRow[]): void {
  for (let i = 1; i < rows.length; i++) {
    const prev = rows[i - 1];
    const curr = rows[i];
    if (prev.balance === null || curr.balance === null) continue;
    const delta = curr.balance - prev.balance;
    const amt = curr.credit ?? curr.debit;
    if (amt === null) continue;
    if (Math.abs(delta - amt) <= 0.51) {
      curr.credit = amt; curr.debit = null;
    } else if (Math.abs(delta + amt) <= 0.51) {
      curr.debit = amt; curr.credit = null;
    }
  }
}

/* ------------------------------------------------------------------ */
/* Main parse                                                          */
/* ------------------------------------------------------------------ */

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function buildStatement(lines: Line[], fullText: string): ParsedStatement | null {
  const warnings: string[] = [];
  const profile = detectBank(fullText);
  const currencyInfo = detectCurrency(fullText, profile?.defaultCurrency);
  if (!currencyInfo.confident) {
    warnings.push(`Currency not explicitly stated in the statement; assumed ${currencyInfo.code}.`);
  }

  const dateOpts: DateParseOptions = {
    order: profile?.dateOrder || (currencyInfo.code === "USD" ? "MDY" : "DMY"),
  };
  // Default year for year-less dates: first 4-digit year in the document
  const yearMatch = fullText.match(/\b(20\d{2}|19\d{2})\b/);
  if (yearMatch) dateOpts.defaultYear = parseInt(yearMatch[1], 10);

  const columns = findColumns(lines, profile);
  let rows: RawRow[] = [];
  if (columns) {
    rows = parseRowsWithColumns(lines, columns, profile, dateOpts);
  }
  if (rows.length === 0) {
    rows = parseRowsGeneric(lines, dateOpts);
    if (rows.length > 0) warnings.push("No standard table header found; used generic date-anchored parsing.");
  }
  if (rows.length === 0) return null;

  fixDirectionsByBalance(rows);

  const meta = extractMetadata(lines, fullText, profile);

  // Totals
  let totalDeposits = 0;
  let totalWithdrawals = 0;
  for (const r of rows) {
    if (r.credit) totalDeposits += r.credit;
    if (r.debit) totalWithdrawals += r.debit;
  }
  totalDeposits = round2(totalDeposits);
  totalWithdrawals = round2(totalWithdrawals);

  // Starting / ending balances
  const first = rows[0];
  const last = rows[rows.length - 1];
  let startingBalance: number;
  if (meta.openingBalance !== null) {
    startingBalance = meta.openingBalance;
  } else if (first.balance !== null) {
    startingBalance = round2(first.balance - (first.credit || 0) + (first.debit || 0));
  } else {
    startingBalance = 0;
    warnings.push("Opening balance not found in the statement; assumed 0.");
  }

  let endingBalance: number;
  if (meta.closingBalance !== null) {
    endingBalance = meta.closingBalance;
  } else if (last.balance !== null) {
    endingBalance = last.balance;
  } else {
    endingBalance = round2(startingBalance + totalDeposits - totalWithdrawals);
    warnings.push("Closing balance not found in the statement; computed from transactions.");
  }

  // Fill missing running balances
  let running = startingBalance;
  const transactions: ParsedTransaction[] = rows.map((r, i) => {
    if (r.balance !== null) running = r.balance;
    else running = round2(running + (r.credit || 0) - (r.debit || 0));
    return {
      id: `tx-${i + 1}`,
      date: r.date,
      description: r.description.replace(/\s+/g, " ").trim() || "Bank Transaction",
      category: categorize(r.description),
      reference: r.reference || "",
      deposit: r.credit !== null ? round2(r.credit) : null,
      withdrawal: r.debit !== null ? round2(r.debit) : null,
      balance: round2(running),
    };
  });

  // Reconciliation (honest check, no fake accuracy claims)
  let reconciled = true;
  const hasBalanceEvidence = rows.some((r) => r.balance !== null) || meta.openingBalance !== null || meta.closingBalance !== null;
  if (!hasBalanceEvidence) {
    reconciled = false;
    warnings.push("No running balances found in the statement; totals could not be verified.");
  } else {
    const expected = round2(startingBalance + totalDeposits - totalWithdrawals);
    if (Math.abs(expected - endingBalance) > 1.0) {
      reconciled = false;
      warnings.push(`Balances do not fully reconcile (expected closing ${expected}, statement shows ${endingBalance}).`);
    }
    // Row-by-row check where consecutive balances exist
    let rowMismatches = 0;
    for (let i = 1; i < rows.length; i++) {
      const prev = rows[i - 1];
      const curr = rows[i];
      if (prev.balance === null || curr.balance === null) continue;
      const expectedRow = prev.balance + (curr.credit || 0) - (curr.debit || 0);
      if (Math.abs(expectedRow - curr.balance) > 0.51) rowMismatches++;
    }
    if (rowMismatches > 0) {
      reconciled = false;
      warnings.push(`${rowMismatches} transaction row(s) do not match the running balance printed in the statement.`);
    }
  }

  const statementPeriod = meta.statementPeriod ||
    (transactions.length > 0 ? `${transactions[0].date} to ${transactions[transactions.length - 1].date}` : "Recent Period");

  return {
    bankName: meta.bankName,
    accountHolderName: meta.accountHolderName || "Account Holder",
    accountNumber: meta.accountNumber || "XXXX-XXXX",
    ifscSwift: meta.ifscSwift || "",
    statementPeriod,
    startingBalance: round2(startingBalance),
    endingBalance: round2(endingBalance),
    totalDeposits,
    totalWithdrawals,
    currency: currencyInfo.code,
    transactionsCount: transactions.length,
    transactions,
    reconciled,
    engine: "parser",
    parserWarnings: warnings,
  };
}

/** Parse positioned PDF text items (from pdfjs) into a statement. */
export function parseStatementItems(items: PdfTextItem[]): ParsedStatement | null {
  if (!items || items.length === 0) return null;
  const lines = buildLinesFromItems(items);
  if (lines.length === 0) return null;
  const fullText = lines.map((l) => l.text).join("\n");
  return buildStatement(lines, fullText);
}

/** Parse line-structured plain text (e.g. client-extracted textData). */
export function parseStatementText(text: string): ParsedStatement | null {
  if (!text || !text.trim()) return null;
  const lines = buildLinesFromText(text);
  if (lines.length === 0) return null;
  return buildStatement(lines, text);
}
