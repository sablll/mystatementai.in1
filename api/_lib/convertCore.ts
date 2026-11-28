/**
 * Conversion routing for StatementAI.
 *
 * Primary path: StatementAI's own free parser (digital PDFs, zero AI cost).
 * Fallback path: the existing Gemini conversion, used ONLY when the
 * parser cannot handle the input — i.e. scanned/image PDFs with no
 * extractable text, or PDFs where the parser finds zero transactions.
 *
 * The Gemini code itself lives in the handlers (server.ts /
 * api/convert-statement.ts) and is untouched; this module only decides
 * whether the free parser can answer first.
 */

import { parseStatementItems, parseStatementText, type ParsedStatement, type PdfTextItem } from "./statementParser.js";
import { extractPdfItems, PdfPasswordError } from "./pdfText.js";

export { PdfPasswordError };

export interface ConvertInput {
  textData?: string;
  base64Data?: string;
  mimeType?: string;
  fileName?: string;
  /** Positioned text items extracted client-side (browser flow). */
  pdfItems?: PdfTextItem[];
  /** Password for encrypted PDFs (REST API / base64 path only). */
  pdfPassword?: string;
}

/**
 * Try to convert with the free local parser.
 * Returns the parsed statement, or null when the input needs the
 * Gemini fallback (scanned PDF, no text layer, zero transactions found).
 * Throws PdfPasswordError when an encrypted PDF has a missing/wrong
 * password on the server-side extraction path.
 */
export async function tryLocalParse(input: ConvertInput): Promise<ParsedStatement | null> {
  // 1) Positioned items from the browser (password already handled client-side)
  if (Array.isArray(input.pdfItems) && input.pdfItems.length > 0) {
    const parsed = parseStatementItems(input.pdfItems);
    if (parsed && parsed.transactions.length > 0) return parsed;
    // Items existed but no transactions found → let Gemini try the text.
    return null;
  }

  // 2) Base64 PDF (REST API / direct upload) → server-side extraction
  if (input.base64Data && (input.mimeType === "application/pdf" || !input.mimeType)) {
    let buffer: Buffer;
    try {
      buffer = Buffer.from(input.base64Data, "base64");
    } catch {
      return null;
    }
    // Quick magic check so images don't go down the PDF path
    if (buffer.subarray(0, 5).toString("latin1") === "%PDF-") {
      const { items } = await extractPdfItems(new Uint8Array(buffer), input.pdfPassword);
      if (items.length === 0) return null; // scanned/image PDF → Gemini
      const parsed = parseStatementItems(items);
      if (parsed && parsed.transactions.length > 0) return parsed;
      return null;
    }
    return null; // not a PDF (image etc.) → Gemini
  }

  // 3) Plain text (client-extracted textData without positions)
  if (input.textData && input.textData.trim().length > 0) {
    const parsed = parseStatementText(input.textData);
    if (parsed && parsed.transactions.length > 0) return parsed;
    return null;
  }

  return null;
}
