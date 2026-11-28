/**
 * Server-side PDF text extraction with positions, using pdfjs-dist
 * (free/open-source, Apache-2.0). Used for the base64 upload path and
 * the REST API; the browser flow extracts items client-side instead.
 *
 * No AI involved — this is plain text-layer extraction. Image-only
 * (scanned) PDFs yield zero items, and the caller falls back to the
 * existing Gemini path for those.
 */

import path from "path";
import type { PdfTextItem } from "./statementParser.js";

export class PdfPasswordError extends Error {
  code: "PASSWORD_REQUIRED" | "PASSWORD_INCORRECT";
  constructor(code: "PASSWORD_REQUIRED" | "PASSWORD_INCORRECT", message: string) {
    super(message);
    this.name = "PdfPasswordError";
    this.code = code;
  }
}

let pdfjsPromise: Promise<any> | null = null;

function resolvePackageFile(rel: string): string | null {
  // ESM (tsx / Vercel)
  try {
    const meta: any = import.meta as any;
    if (meta && typeof meta.resolve === "function") {
      const url: string = meta.resolve(`pdfjs-dist/${rel}`);
      return url.startsWith("file://") ? new URL(url).pathname : url;
    }
  } catch { /* fall through */ }
  // CJS (esbuild-bundled server.cjs)
  try {
    // eslint-disable-next-line no-eval
    const req = eval("require") as NodeRequire;
    return req.resolve(`pdfjs-dist/${rel}`);
  } catch { /* fall through */ }
  // Last resort: relative to cwd
  try {
    return path.join(process.cwd(), "node_modules", "pdfjs-dist", rel);
  } catch {
    return null;
  }
}

let standardFontDataUrl: string | undefined;

async function loadPdfjs(): Promise<any> {
  if (!pdfjsPromise) {
    pdfjsPromise = (async () => {
      // @ts-ignore - legacy build entry, types may not resolve in every setup
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
      const worker = resolvePackageFile("legacy/build/pdf.worker.mjs");
      if (worker) {
        pdfjs.GlobalWorkerOptions.workerSrc = worker;
        // <pkg>/legacy/build/pdf.worker.mjs -> <pkg>/standard_fonts/
        const pkgRoot = path.resolve(path.dirname(worker), "..", "..");
        standardFontDataUrl = path.join(pkgRoot, "standard_fonts") + path.sep;
      }
      return pdfjs;
    })();
  }
  return pdfjsPromise;
}

/**
 * Extract positioned text items from a PDF buffer.
 * Throws PdfPasswordError for encrypted PDFs with a missing/wrong password.
 * Returns an empty items array for image-only (scanned) PDFs.
 */
export async function extractPdfItems(
  data: Uint8Array,
  password?: string
): Promise<{ items: PdfTextItem[]; numPages: number }> {
  const pdfjs = await loadPdfjs();

  let doc: any;
  try {
    doc = await pdfjs.getDocument({
      data,
      password: password || undefined,
      standardFontDataUrl,
      // Text extraction only — no rendering, no eval of embedded JS.
      isEvalSupported: false,
      disableFontFace: true,
    }).promise;
  } catch (err: any) {
    if (err && err.name === "PasswordException") {
      // pdfjs codes: 1 = NEED_PASSWORD, 2 = INCORRECT_PASSWORD
      if (err.code === 2 || /incorrect/i.test(err.message || "")) {
        throw new PdfPasswordError("PASSWORD_INCORRECT", "The password provided for this PDF is incorrect.");
      }
      throw new PdfPasswordError("PASSWORD_REQUIRED", "This PDF is password protected. Please provide the password.");
    }
    throw err;
  }

  const items: PdfTextItem[] = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const textContent = await page.getTextContent();
    for (const item of textContent.items as any[]) {
      if (!item || typeof item.str !== "string") continue;
      const t = item.transform || [1, 0, 0, 1, 0, 0];
      items.push({
        page: p,
        x: t[4],
        y: t[5],
        width: item.width || 0,
        height: item.height || Math.abs(t[3]) || 0,
        str: item.str,
      });
    }
  }
  const numPages = doc.numPages;
  try { await doc.destroy(); } catch { /* ignore */ }
  return { items, numPages };
}
