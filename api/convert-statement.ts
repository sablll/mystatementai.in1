import { GoogleGenAI, Type } from "@google/genai";
import { tryLocalParse } from "./_lib/convertCore.js";

// Helper to normalize and ensure type safety of parsed statement data
function normalizeParsedStatement(data: any): any {
  if (!data || typeof data !== "object") {
    data = {};
  }

  const rawTxList = Array.isArray(data.transactions) ? data.transactions : [];
  const validTransactions: any[] = [];

  let calcStartingBalance = typeof data.startingBalance === "number" && !isNaN(data.startingBalance) ? data.startingBalance : 0;
  let runningBal = calcStartingBalance;
  let totalDeposits = 0;
  let totalWithdrawals = 0;

  for (let i = 0; i < rawTxList.length; i++) {
    const tx = rawTxList[i];
    if (!tx || typeof tx !== "object") continue;

    const depositVal = typeof tx.deposit === "number" && !isNaN(tx.deposit) && tx.deposit > 0 ? tx.deposit : (tx.deposit ? parseFloat(String(tx.deposit).replace(/[^0-9.-]/g, "")) || null : null);
    const withdrawalVal = typeof tx.withdrawal === "number" && !isNaN(tx.withdrawal) && tx.withdrawal > 0 ? tx.withdrawal : (tx.withdrawal ? parseFloat(String(tx.withdrawal).replace(/[^0-9.-]/g, "")) || null : null);

    if (depositVal && !isNaN(depositVal)) totalDeposits += depositVal;
    if (withdrawalVal && !isNaN(withdrawalVal)) totalWithdrawals += withdrawalVal;

    let balanceVal = typeof tx.balance === "number" && !isNaN(tx.balance)
      ? tx.balance
      : (tx.balance ? parseFloat(String(tx.balance).replace(/[^0-9.-]/g, "")) : (runningBal + (depositVal || 0) - (withdrawalVal || 0)));

    if (isNaN(balanceVal)) {
      balanceVal = runningBal;
    }
    runningBal = balanceVal;

    validTransactions.push({
      id: tx.id || `tx-${i + 1}`,
      date: String(tx.date || new Date().toISOString().split("T")[0]).trim(),
      description: String(tx.description || "Bank Transaction").trim(),
      category: String(tx.category || "Miscellaneous").trim(),
      reference: tx.reference ? String(tx.reference).trim() : "",
      deposit: depositVal,
      withdrawal: withdrawalVal,
      balance: balanceVal,
    });
  }

  return {
    bankName: String(data.bankName || "Bank Statement").trim(),
    accountHolderName: String(data.accountHolderName || "Account Holder").trim(),
    accountNumber: String(data.accountNumber || "XXXX-XXXX").trim(),
    ifscSwift: data.ifscSwift ? String(data.ifscSwift).trim() : "",
    statementPeriod: String(data.statementPeriod || "Recent Period").trim(),
    startingBalance: typeof data.startingBalance === "number" && !isNaN(data.startingBalance) ? data.startingBalance : calcStartingBalance,
    endingBalance: typeof data.endingBalance === "number" && !isNaN(data.endingBalance) ? data.endingBalance : runningBal,
    totalDeposits: typeof data.totalDeposits === "number" && !isNaN(data.totalDeposits) ? data.totalDeposits : Math.round(totalDeposits * 100) / 100,
    totalWithdrawals: typeof data.totalWithdrawals === "number" && !isNaN(data.totalWithdrawals) ? data.totalWithdrawals : Math.round(totalWithdrawals * 100) / 100,
    currency: String(data.currency || "USD").toUpperCase().trim(),
    transactionsCount: validTransactions.length,
    transactions: validTransactions,
  };
}

// Regex extraction fallback for extreme malformed or truncated AI output
function extractStatementViaRegex(rawText: string): any {
  const result: any = {
    bankName: "Bank Statement",
    accountHolderName: "Account Holder",
    accountNumber: "XXXX-XXXX",
    statementPeriod: "Recent Period",
    startingBalance: 0,
    endingBalance: 0,
    totalDeposits: 0,
    totalWithdrawals: 0,
    currency: "USD",
    transactions: [],
  };

  const matchBank = rawText.match(/"bankName"\s*:\s*"([^"]+)"/i);
  if (matchBank) result.bankName = matchBank[1];

  const matchHolder = rawText.match(/"accountHolderName"\s*:\s*"([^"]+)"/i);
  if (matchHolder) result.accountHolderName = matchHolder[1];

  const matchAcc = rawText.match(/"accountNumber"\s*:\s*"([^"]+)"/i);
  if (matchAcc) result.accountNumber = matchAcc[1];

  const matchPeriod = rawText.match(/"statementPeriod"\s*:\s*"([^"]+)"/i);
  if (matchPeriod) result.statementPeriod = matchPeriod[1];

  const matchCurr = rawText.match(/"currency"\s*:\s*"([^"]+)"/i);
  if (matchCurr) result.currency = matchCurr[1];

  const matchStartBal = rawText.match(/"startingBalance"\s*:\s*(-?[\d.]+)/i);
  if (matchStartBal) result.startingBalance = parseFloat(matchStartBal[1]);

  const matchEndBal = rawText.match(/"endingBalance"\s*:\s*(-?[\d.]+)/i);
  if (matchEndBal) result.endingBalance = parseFloat(matchEndBal[1]);

  const txRegex = /\{\s*"date"\s*:\s*"([^"]+)"\s*,\s*"description"\s*:\s*"([^"]+)"(?:[^}]*?"category"\s*:\s*"([^"]+)")?(?:[^}]*?"(?:withdrawal|debit)"\s*:\s*([\d.]+))?(?:[^}]*?"(?:deposit|credit)"\s*:\s*([\d.]+))?(?:[^}]*?"balance"\s*:\s*([\d.-]+))?[^}]*\}/gi;
  
  let match;
  let idx = 1;
  while ((match = txRegex.exec(rawText)) !== null) {
    result.transactions.push({
      id: `tx-${idx++}`,
      date: match[1] || "",
      description: match[2] || "Transaction",
      category: match[3] || "Miscellaneous",
      withdrawal: match[4] ? parseFloat(match[4]) : null,
      deposit: match[5] ? parseFloat(match[5]) : null,
      balance: match[6] ? parseFloat(match[6]) : 0,
    });
  }

  return result;
}

// Multi-stage robust JSON parser and recovery engine
function robustParseStatementJson(rawText: string): any {
  if (!rawText || typeof rawText !== "string") {
    throw new Error("Empty response received from AI model.");
  }

  let text = rawText.trim();

  // Strip markdown fences
  if (text.includes("```")) {
    text = text.replace(/```(?:json)?\s*([\s\S]*?)\s*```/gi, "$1").trim();
  }

  // Slice to outermost braces
  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    text = text.substring(firstBrace, lastBrace + 1);
  } else if (firstBrace !== -1) {
    text = text.substring(firstBrace);
  }

  const tryParse = (str: string) => {
    try {
      return JSON.parse(str);
    } catch {
      return null;
    }
  };

  // Pass 1: Direct JSON.parse
  let parsed = tryParse(text);
  if (parsed && typeof parsed === "object") {
    return normalizeParsedStatement(parsed);
  }

  // Pass 2: Clean unescaped control characters
  let cleaned = text
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g, "")
    .replace(/,\s*([}\]])/g, "$1");

  parsed = tryParse(cleaned);
  if (parsed && typeof parsed === "object") {
    return normalizeParsedStatement(parsed);
  }

  // Pass 3: Truncated JSON recovery
  const txKeyIdx = cleaned.indexOf('"transactions"');
  if (txKeyIdx !== -1) {
    const arrayStart = cleaned.indexOf("[", txKeyIdx);
    if (arrayStart !== -1) {
      const lastObjClose = cleaned.lastIndexOf("}");
      if (lastObjClose > arrayStart) {
        const truncatedSlice = cleaned.substring(0, lastObjClose + 1) + "]}";
        const sanitizedSlice = truncatedSlice.replace(/,\s*([}\]])/g, "$1");
        parsed = tryParse(sanitizedSlice);
        if (parsed && typeof parsed === "object") {
          return normalizeParsedStatement(parsed);
        }
      }
    }
  }

  // Pass 4: Balance braces
  let balanced = cleaned;
  let inString = false;
  let escaped = false;
  for (let i = 0; i < balanced.length; i++) {
    const char = balanced[i];
    if (char === '\\' && inString) {
      escaped = !escaped;
    } else if (char === '"' && !escaped) {
      inString = !inString;
    } else {
      escaped = false;
    }
  }
  if (inString) {
    balanced += '"';
  }

  let openBraces = 0;
  let openBrackets = 0;
  inString = false;
  escaped = false;
  for (let i = 0; i < balanced.length; i++) {
    const char = balanced[i];
    if (char === '\\' && inString) {
      escaped = !escaped;
    } else if (char === '"' && !escaped) {
      inString = !inString;
    } else if (!inString) {
      if (char === '{') openBraces++;
      else if (char === '}') openBraces = Math.max(0, openBraces - 1);
      else if (char === '[') openBrackets++;
      else if (char === ']') openBrackets = Math.max(0, openBrackets - 1);
    } else {
      escaped = false;
    }
  }
  while (openBrackets > 0) {
    balanced += "]";
    openBrackets--;
  }
  while (openBraces > 0) {
    balanced += "}";
    openBraces--;
  }
  balanced = balanced.replace(/,\s*([}\]])/g, "$1");
  parsed = tryParse(balanced);
  if (parsed && typeof parsed === "object") {
    return normalizeParsedStatement(parsed);
  }

  // Pass 5: Regex fallback
  const regexResult = extractStatementViaRegex(rawText);
  if (regexResult && (regexResult.transactions.length > 0 || regexResult.bankName)) {
    return normalizeParsedStatement(regexResult);
  }

  throw new Error("Unable to parse structured data from the statement.");
}

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Content-Type", "application/json");
    return res.status(405).json({ success: false, error: "Method Not Allowed" });
  }

  try {
    const { textData, base64Data, mimeType, fileName, pdfItems, pdfPassword } = req.body || {};

    if (!textData && (!base64Data || !mimeType) && !(Array.isArray(pdfItems) && pdfItems.length > 0)) {
      res.setHeader("Content-Type", "application/json");
      return res.status(400).json({
        success: false,
        error: "Missing textData or base64Data/mimeType in request body.",
      });
    }

    // Primary path: StatementAI's own free parser (digital PDFs, no AI cost).
    // The Gemini path below runs ONLY when the parser cannot handle the
    // input (scanned/image PDF with no text layer, or zero transactions).
    try {
      const localParsed = await tryLocalParse({ textData, base64Data, mimeType, fileName, pdfItems, pdfPassword });
      if (localParsed) {
        const data = normalizeParsedStatement(localParsed);
        data.reconciled = localParsed.reconciled;
        data.engine = "parser";
        data.parserWarnings = localParsed.parserWarnings;
        res.setHeader("Content-Type", "application/json");
        return res.status(200).json({ success: true, data });
      }
    } catch (parseErr: any) {
      if (parseErr && parseErr.name === "PdfPasswordError") {
        res.setHeader("Content-Type", "application/json");
        return res.status(400).json({ success: false, error: parseErr.message, code: parseErr.code });
      }
      console.warn("[Vercel Handler] Local parser failed, falling back to Gemini:", parseErr?.message || parseErr);
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.setHeader("Content-Type", "application/json");
      return res.status(500).json({
        success: false,
        error: "GEMINI_API_KEY environment variable is required on the server.",
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const systemInstruction = `You are a professional bank statement parser. Extract ALL transaction rows and account summary details accurately.
Rules:
1. Extract EVERY transaction. Do NOT skip or aggregate rows.
2. Extract Name, Bank, Account Number, IFSC/SWIFT.
3. Infer transaction year from statement period if missing.
4. Categorize transactions matching exactly: Revenue, Software & Hosting, Office Operations, Meals & Entertainment, Rent & Lease, Salaries & Wages, Advertising & Marketing, Utilities, Professional Services, Travel & Transport, Bank Fees, Miscellaneous.
5. Recalculate or extract running balances.
6. Return valid JSON adhering to the provided schema.`;

    let contents: any[] = [];
    if (textData) {
      contents = [
        `Analyze raw statement text and extract summary (starting balance, ending balance, account number, currency, bank details) and ALL transactions:
Raw text:
${textData}`
      ];
    } else {
      contents = [
        {
          inlineData: {
            mimeType,
            data: base64Data,
          },
        },
        "Extract starting balance, ending balance, account number, currency, bank, and ALL transactions from this document.",
      ];
    }

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        bankName: { type: Type.STRING },
        accountHolderName: { type: Type.STRING },
        accountNumber: { type: Type.STRING },
        ifscSwift: { type: Type.STRING },
        statementPeriod: { type: Type.STRING },
        startingBalance: { type: Type.NUMBER },
        endingBalance: { type: Type.NUMBER },
        totalDeposits: { type: Type.NUMBER },
        totalWithdrawals: { type: Type.NUMBER },
        currency: { type: Type.STRING },
        transactions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              date: { type: Type.STRING },
              description: { type: Type.STRING },
              category: { type: Type.STRING },
              reference: { type: Type.STRING },
              withdrawal: { type: Type.NUMBER },
              deposit: { type: Type.NUMBER },
              balance: { type: Type.NUMBER },
            },
            required: ["date", "description", "category"],
          },
        },
      },
      required: [
        "bankName",
        "accountHolderName",
        "accountNumber",
        "ifscSwift",
        "statementPeriod",
        "startingBalance",
        "endingBalance",
        "totalDeposits",
        "totalWithdrawals",
        "currency",
        "transactions",
      ],
    };

    let result;
    try {
      result = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema,
          temperature: 0.1,
        },
      });
    } catch {
      result = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema,
          temperature: 0.1,
        },
      });
    }

    const parsedData = robustParseStatementJson(result.text || "{}");
    parsedData.engine = "gemini";

    res.setHeader("Content-Type", "application/json");
    return res.status(200).json({
      success: true,
      data: parsedData,
    });
  } catch (error: any) {
    console.error("[Vercel Handler] Conversion Error:", error);
    res.setHeader("Content-Type", "application/json");
    return res.status(500).json({
      success: false,
      error: error.message || "An unexpected error occurred during bank statement parsing.",
    });
  }
}
