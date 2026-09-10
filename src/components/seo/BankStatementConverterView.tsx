/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  Sparkles, 
  FileSpreadsheet, 
  ShieldCheck, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  Lock, 
  Clock, 
  FileText, 
  Check, 
  Zap, 
  Layers,
  Filter,
  BarChart3,
  RefreshCw,
  Users,
  Briefcase,
  Building2,
  Calculator,
  Search,
  CheckCircle2,
  FileCheck2,
  PieChart,
  ArrowDownToLine,
  TrendingUp,
  Receipt,
  BookOpen,
  CreditCard
} from 'lucide-react';
import { ActiveView } from '../../types';
import { updateSeoMetadata } from '../../utils/seo';
import ConverterView from '../ConverterView';
import SeoInternalLinks from './SeoInternalLinks';

interface ViewProps {
  setView: (view: ActiveView) => void;
}

export default function BankStatementConverterView({ setView }: ViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What is a bank statement converter?',
      answer: 'A bank statement converter is software designed to extract transactional table data from static PDF, scanned, or digital financial statements and convert it into editable, structured spreadsheets such as Microsoft Excel (.xlsx) and CSV files. Instead of manually keying in dates, descriptions, debits, credits, and balances, a converter automates the extraction so records are ready for analysis and accounting software.'
    },
    {
      question: 'How do I convert a bank statement PDF to Excel?',
      answer: 'To convert a bank statement PDF to Excel using MyStatementAI: (1) Upload your bank statement PDF into the converter box on this page, (2) MyStatementAI automatically reads the document layout and extracts transaction rows while performing mathematical balance verification, (3) Preview and inspect your transaction data in the interactive table, and (4) Click "Download Excel (.xlsx)" to receive a fully formatted workbook with genuine numeric cell values.'
    },
    {
      question: 'Can I convert a bank statement PDF to CSV?',
      answer: 'Yes. MyStatementAI allows you to convert any bank statement PDF directly into a standardized CSV (Comma-Separated Values) spreadsheet. The generated CSV adheres to universal UTF-8 formatting and standard column headers, making it instantly compatible with accounting platforms like QuickBooks Online, Xero, Sage, Wave, FreshBooks, and Zoho Books.'
    },
    {
      question: 'Is the bank statement converter free?',
      answer: 'Yes. MyStatementAI provides a free online bank statement converter where you can convert statements, preview extracted transaction ledgers, audit debit and credit balances, and download clean Excel and CSV files without software installation or paywalls.'
    },
    {
      question: 'Can I convert scanned bank statements?',
      answer: 'Yes. In addition to native digital PDFs issued directly by online banking portals, MyStatementAI includes optical character recognition (OCR) models trained specifically on financial typography. This allows you to convert scanned paper printouts and high-resolution document photos into structured spreadsheets.'
    },
    {
      question: 'Is my bank statement data secure?',
      answer: 'Security and data privacy are core principles of MyStatementAI. All data transfers use 256-bit TLS encryption, and files are processed in ephemeral memory pipelines. When processing password-protected statements, decryption occurs client-side in your browser so passwords are never transmitted. Once your transaction conversion is complete, file data is not permanently stored or harvested.'
    },
    {
      question: 'Which banks are supported?',
      answer: 'MyStatementAI features a layout-agnostic parsing engine that supports bank statements from virtually any financial institution worldwide. This includes major global and regional institutions like Chase, Bank of America, Wells Fargo, Citibank, Capital One, HSBC, Barclays, Lloyds, Royal Bank of Canada (RBC), TD Bank, ANZ, Commonwealth Bank, State Bank of India (SBI), HDFC, ICICI, as well as modern neobanks and credit unions.'
    }
  ];

  useEffect(() => {
    updateSeoMetadata({
      title: 'Bank Statement Converter – Convert PDF to Excel & CSV Free | MyStatementAI',
      description: 'Convert bank statement PDF to Excel or CSV with MyStatementAI. Extract transactions quickly, organize financial data, and download clean, structured files.',
      canonicalPath: '/bank-statement-converter',
      keywords: 'Bank Statement Converter, bank statement converter to Excel, bank statement converter to CSV, PDF bank statement to Excel, PDF bank statement to CSV, PDF bank statement converter, bank statement PDF to Excel converter, convert bank statement to Excel, convert bank statement to CSV, convert bank statement PDF to Excel free, free bank statement converter, bank statement PDF converter, bank statement analyzer, AI bank statement converter',
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            'name': 'MyStatementAI Bank Statement Converter',
            'url': 'https://www.mystatementai.in/bank-statement-converter',
            'applicationCategory': 'FinanceApplication',
            'operatingSystem': 'All',
            'description': 'Convert bank statement PDF to Excel or CSV with MyStatementAI. Extract transactions quickly, organize financial data, and download clean, structured files.',
            'offers': {
              '@type': 'Offer',
              'price': '0',
              'priceCurrency': 'USD'
            }
          },
          {
            '@type': 'BreadcrumbList',
            'itemListElement': [
              {
                '@type': 'ListItem',
                'position': 1,
                'name': 'Home',
                'item': 'https://www.mystatementai.in/'
              },
              {
                '@type': 'ListItem',
                'position': 2,
                'name': 'Bank Statement Converter',
                'item': 'https://www.mystatementai.in/bank-statement-converter'
              }
            ]
          },
          {
            '@type': 'FAQPage',
            'mainEntity': faqs.map(f => ({
              '@type': 'Question',
              'name': f.question,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': f.answer
              }
            }))
          }
        ]
      }
    });
  }, []);

  const scrollToConverter = () => {
    const el = document.getElementById('interactive-converter-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="bank-statement-converter-seo-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-20">
      
      {/* 1. HERO SECTION */}
      <section id="hero-section" className="text-center max-w-4xl mx-auto space-y-6 pt-2 sm:pt-6">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold shadow-xs">
          <Sparkles className="h-4 w-4 text-blue-600" />
          <span>AI-Powered Financial Document Extraction</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-tight">
          Bank Statement Converter – PDF to Excel &amp; CSV
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
          Convert your bank statement PDF into clean Excel or CSV data in seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            id="hero-primary-cta"
            onClick={scrollToConverter}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center space-x-2.5 cursor-pointer"
          >
            <span>Convert Bank Statement Free</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            id="hero-secondary-cta"
            onClick={scrollToConverter}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-base border border-slate-300 shadow-xs transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Try MyStatementAI</span>
            <Sparkles className="h-4 w-4 text-blue-500" />
          </button>
        </div>

        {/* Value Prop Badges */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-500">
          <span className="flex items-center space-x-1.5">
            <Check className="h-4 w-4 text-emerald-500" />
            <span>Clean Excel (.xlsx) &amp; CSV</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <Check className="h-4 w-4 text-emerald-500" />
            <span>Mathematical Balance Audit</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <Check className="h-4 w-4 text-emerald-500" />
            <span>Zero Permanent File Storage</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <Check className="h-4 w-4 text-emerald-500" />
            <span>No Installation Required</span>
          </span>
        </div>
      </section>

      {/* 2. INTERACTIVE CONVERTER SECTION (REAL CONVERTER) */}
      <section 
        id="interactive-converter-section" 
        className="scroll-mt-20 bg-slate-50/70 border border-slate-200/90 rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xs space-y-6"
      >
        <div className="max-w-3xl mx-auto text-center space-y-2 pt-2">
          <div className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600">
            <Zap className="h-3.5 w-3.5" />
            <span>Live Interactive Tool</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Upload Your Statement to Begin
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Drag and drop your PDF bank statement below, or explore one of the preloaded demo statements to test the conversion process immediately.
          </p>
        </div>

        {/* Embedded working ConverterView */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <ConverterView disableSeoSync={true} />
        </div>
      </section>

      {/* 3. EXPLAIN: WHAT IS A BANK STATEMENT CONVERTER? */}
      <section id="what-is-converter" className="space-y-6">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            Fundamentals &amp; Technology
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            What is a Bank Statement Converter?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
            <p>
              A <strong>bank statement converter</strong> is a specialized financial data processing tool designed to transform static, non-editable PDF, digital, or scanned statements into structured, machine-readable formats like Excel (.xlsx) and CSV spreadsheets.
            </p>
            <p>
              When banks produce monthly account statements, they use portable document formats (PDFs) optimized strictly for visual presentation and print fidelity. Underneath the visual layer, text is stored as disconnected vector glyphs and spatial coordinates rather than logical rows and columns. Consequently, when users attempt to copy and paste text directly into a spreadsheet, data becomes garbled: debits and credits merge into single cells, multi-line merchant descriptions wrap unpredictably, and numerical decimal precision is lost.
            </p>
            <p>
              An advanced <strong>AI bank statement converter</strong> like MyStatementAI solves this problem. It analyzes document geometry, table headers, and numerical alignment, systematically isolating every transaction into clean columns: transaction date, merchant description, reference number, debit or credit amount, and running account balance.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
            <h3 className="font-semibold text-slate-900 text-base flex items-center space-x-2">
              <FileCheck2 className="h-5 w-5 text-blue-600" />
              <span>How Extraction Restores Structure</span>
            </h3>
            <div className="space-y-3 text-xs text-slate-600">
              <div className="p-3 bg-rose-50/70 border border-rose-200/60 rounded-xl space-y-1">
                <span className="font-semibold text-rose-900 block">Flat Unstructured PDF:</span>
                <p className="font-mono text-[11px] text-rose-800">
                  09/04/2026 UBER TRIP 12.50 BAL 4,821.10 (unformatted text string, unaligned table)
                </p>
              </div>
              <div className="p-3 bg-emerald-50/70 border border-emerald-200/60 rounded-xl space-y-1">
                <span className="font-semibold text-emerald-900 block">Structured Excel / CSV Output:</span>
                <div className="grid grid-cols-4 gap-1 font-mono text-[10px] text-emerald-800 pt-1">
                  <span>Date: 2026-09-04</span>
                  <span>Vendor: UBER</span>
                  <span>Debit: 12.50</span>
                  <span>Bal: 4821.10</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-normal">
              Structured transaction tables eliminate hours of manual bookkeeping and ensure mathematical integrity across accounting periods.
            </p>
          </div>
        </div>
      </section>

      {/* 4. CONVERT BANK STATEMENT PDF TO EXCEL */}
      <section id="pdf-to-excel-section" className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xs space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            XLSX Spreadsheet Compatibility
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            Convert Bank Statement PDF to Excel
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Moving your financial data from a static <strong>PDF to Excel</strong> gives you full control over sorting, formulas, pivot tables, and account reconciliations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-slate-900 text-base">
              True Numeric Cell Formatting
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              When you use our <strong>bank statement converter to Excel</strong>, amounts are exported as genuine floating-point decimals, not plain text strings. You can immediately write <code className="font-mono bg-slate-200 px-1 py-0.5 rounded text-[11px]">=SUM()</code>, <code className="font-mono bg-slate-200 px-1 py-0.5 rounded text-[11px]">=AVERAGE()</code>, and pivot formulas.
            </p>
          </div>

          <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-slate-900 text-base">
              Multi-Page Collation
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Statements often span 5 to 30 pages with recurring headers and footers. When you <strong>convert bank statement to Excel</strong>, repetitive page labels are automatically removed to produce one uninterrupted transaction sheet.
            </p>
          </div>

          <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center font-bold">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-slate-900 text-base">
              Universal Spreadsheet Support
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              The exported <code className="font-mono text-slate-700 text-[11px]">.xlsx</code> workbook is compliant with Microsoft Excel (Microsoft 365, 2021, 2019), Google Sheets, Apple Numbers, and LibreOffice Calc without conversion warnings.
            </p>
          </div>
        </div>

        <div className="bg-blue-50/60 border border-blue-200/70 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-blue-900">
          <p className="leading-relaxed">
            Need dedicated guides for specific institutions or spreadsheets? Explore our specialized <button onClick={() => { setView('pdf-bank-statement-to-excel'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="font-semibold underline hover:text-blue-700 cursor-pointer">PDF bank statement to Excel converter</button> and <button onClick={() => { setView('bank-statement-to-excel'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="font-semibold underline hover:text-blue-700 cursor-pointer">bank statement PDF to Excel</button> pages.
          </p>
          <button
            onClick={scrollToConverter}
            className="shrink-0 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-xs cursor-pointer flex items-center space-x-1"
          >
            <span>Convert to Excel</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* 5. CONVERT BANK STATEMENT PDF TO CSV */}
      <section id="pdf-to-csv-section" className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xs space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            Universal Accounting File Standard
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            Convert Bank Statement PDF to CSV
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Comma-Separated Values (CSV) is the universal format for importing financial statements into modern cloud accounting software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
            <p>
              When importing ledger transactions into accounting platforms like QuickBooks Online, Xero, Sage, or Wave, a plain <strong>PDF to CSV</strong> conversion is mandatory. Most accounting engines do not parse raw PDFs or complex workbook macros.
            </p>
            <p>
              Using MyStatementAI as a <strong>free bank statement converter</strong>, your <strong>bank statement PDF to CSV</strong> file includes standard column headers: Date, Description, Category, Reference ID, Withdrawal, Deposit, and Running Balance.
            </p>
            <p>
              When you <strong>convert bank statement to CSV</strong>, commas within merchant descriptions (e.g., &quot;WALMART, STORE #123&quot;) are safely encapsulated in quotes, preventing corrupted column alignment during import.
            </p>
            <div className="pt-2">
              <button
                onClick={() => { setView('bank-statement-to-csv'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 underline"
              >
                <span>Read more about bank statement to CSV mapping</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 font-mono text-xs space-y-3 shadow-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-slate-400">
              <span className="flex items-center space-x-2">
                <FileText className="h-4 w-4 text-blue-400" />
                <span>statement_export.csv</span>
              </span>
              <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                UTF-8 Compliant
              </span>
            </div>
            <pre className="overflow-x-auto text-[11px] leading-relaxed text-slate-300 py-2">
{`Date,Description,Category,Reference,Debit,Credit,Balance
2026-08-01,AMAZON WEB SERVICES,Software,REF-9402,142.50,,12450.25
2026-08-02,CLIENT WIRE TRANSFER,Income,WIRE-8119,,3500.00,15950.25
2026-08-04,OFFICE DEPOT,Supplies,REF-3321,89.20,,15861.05
2026-08-06,PAYROLL ACH DISBURSAL,Payroll,ACH-4412,4200.00,,11661.05`}
            </pre>
            <p className="text-[11px] text-slate-400 border-t border-slate-800 pt-3">
              Standardized format ready for 1-click import into QuickBooks, Xero, NetSuite, or PostgreSQL.
            </p>
          </div>
        </div>
      </section>

      {/* 6. WHO CAN USE A BANK STATEMENT CONVERTER? */}
      <section id="who-can-use-section" className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            Target Audience &amp; Workflows
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            Who Can Use a Bank Statement Converter?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            From sole proprietors to enterprise accounting departments, converting bank statements to structured formats speeds up financial record-keeping across industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* 1. Accountants */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 hover:border-blue-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Calculator className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-slate-900 text-base">Accountants</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Quickly process client financial records during year-end closings and statutory audits. Reconstruct complete general ledgers from client-provided PDFs without waiting for direct bank feed access.
            </p>
          </div>

          {/* 2. Bookkeepers */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 hover:border-blue-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-slate-900 text-base">Bookkeepers</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Eliminate manual monthly reconciliation routines. Convert dozens of monthly statement files into clean CSV batches for instant import into QuickBooks, Xero, or Sage.
            </p>
          </div>

          {/* 3. Small Businesses */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 hover:border-blue-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <Building2 className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-slate-900 text-base">Small Businesses</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Track vendor disbursements, supplier payments, and customer deposits. Consolidate checking and savings statements to monitor operational burn rates and cash balances.
            </p>
          </div>

          {/* 4. Finance Teams */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 hover:border-blue-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Briefcase className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-slate-900 text-base">Finance Teams</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Aggregate statements across multiple regional banking partners for treasury management, variance analysis, and internal budget tracking.
            </p>
          </div>

          {/* 5. Loan / Credit Professionals */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 hover:border-blue-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <CreditCard className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-slate-900 text-base">Loan &amp; Credit Professionals</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Perform document verification and cash flow reviews. Extract monthly deposits and historical transaction consistency from applicant PDFs into structured review spreadsheets.
            </p>
          </div>

          {/* 6. Tax Professionals */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 hover:border-blue-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Receipt className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-slate-900 text-base">Tax Professionals</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Itemize deductible business expenses, charitable contributions, and 1099 independent contractor disbursements from client statements ahead of annual tax filing deadlines.
            </p>
          </div>

          {/* 7. Individuals */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 hover:border-blue-300 transition-colors md:col-span-2 lg:col-span-3">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-slate-900 text-base">Individuals &amp; Households</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Take full ownership of your personal finance data. Convert PDF statements from your checking, savings, or credit card accounts into Google Sheets or Excel to organize family budgets and analyze discretionary spending.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 7. WHY CONVERT A BANK STATEMENT TO EXCEL OR CSV? */}
      <section id="why-convert-section" className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-10 space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            Operational Advantages
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            Why Convert a Bank Statement to Excel or CSV?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Unlocking transaction tables from static PDF formats delivers measurable operational benefits:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="text-blue-600 font-semibold text-sm flex items-center space-x-2">
              <Filter className="h-4 w-4" />
              <span>Easier Sorting</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Order hundreds of transactions chronologically, by dollar amount, or alphabetically by merchant name to spot patterns instantly.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="text-emerald-600 font-semibold text-sm flex items-center space-x-2">
              <Search className="h-4 w-4" />
              <span>Filtering Transactions</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Filter by specific vendor names, tax-deductible items, payroll distributions, or bank fees without scanning through pages of printouts.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="text-violet-600 font-semibold text-sm flex items-center space-x-2">
              <PieChart className="h-4 w-4" />
              <span>Categorization</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Group transactions into structured categories (Utilities, Travel, Software, Payroll, Rent) to understand department-level expenditures.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="text-amber-600 font-semibold text-sm flex items-center space-x-2">
              <ShieldCheck className="h-4 w-4" />
              <span>Reconciliation</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cross-reference your statement ending balances against internal bookkeeping records to identify missing receipts or duplicate charges.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="text-indigo-600 font-semibold text-sm flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>Financial Analysis</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Evaluate monthly cash inflows versus outflows, estimate operating runway, and produce clean visual charts for stakeholders.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="text-teal-600 font-semibold text-sm flex items-center space-x-2">
              <RefreshCw className="h-4 w-4" />
              <span>Accounting Workflows</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Directly upload structured CSV and Excel files into your accounting software without setting up fragile third-party bank credentials.
            </p>
          </div>
        </div>

        <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl flex items-center space-x-3 text-xs text-blue-900">
          <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
          <p className="leading-relaxed">
            <strong>Reducing manual data entry:</strong> Manual transcription of bank statements consumes an average of 45 minutes per document and carries an error rate of 3–5%. Automated parsing reduces this to seconds with 99.5% accuracy.
          </p>
        </div>
      </section>

      {/* 8. HOW TO CONVERT A BANK STATEMENT PDF TO EXCEL (4 STEPS) */}
      <section id="how-to-convert-section" className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            Step-by-Step Guide
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            How to Convert a Bank Statement PDF to Excel
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Follow these four straightforward steps to turn any bank statement PDF into an organized Excel or CSV spreadsheet:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Step 1 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 relative">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-mono font-bold text-sm flex items-center justify-center">
              1
            </div>
            <h3 className="font-semibold text-slate-900 text-base">
              Upload your PDF
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Drag and drop your PDF bank statement directly into the converter box. If your statement is encrypted with a password, enter it securely for client-side unlocking.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 relative">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-mono font-bold text-sm flex items-center justify-center">
              2
            </div>
            <h3 className="font-semibold text-slate-900 text-base">
              Let MyStatementAI process the statement
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Our layout-aware AI engine identifies table borders, extracts transaction rows, classifies deposits and withdrawals, and performs double-entry mathematical balance verification.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 relative">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-mono font-bold text-sm flex items-center justify-center">
              3
            </div>
            <h3 className="font-semibold text-slate-900 text-base">
              Review extracted transactions
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Inspect your parsed ledger in the interactive table. Review account summaries, verify calculated debits and credits, or edit individual rows if required.
            </p>
          </div>

          {/* Step 4 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 relative">
            <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-mono font-bold text-sm flex items-center justify-center">
              4
            </div>
            <h3 className="font-semibold text-slate-900 text-base">
              Download Excel or CSV
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Click <span className="font-semibold text-slate-800">Export Excel (.xlsx)</span> or <span className="font-semibold text-slate-800">Export CSV</span> to save the clean, structured file directly to your device for immediate analysis or software import.
            </p>
          </div>

        </div>

        <div className="text-center pt-2">
          <button
            onClick={scrollToConverter}
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md transition-all cursor-pointer"
          >
            <span>Try the 4-Step Conversion Now</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 9. BANK STATEMENT ANALYZER */}
      <section id="bank-statement-analyzer-section" className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xs space-y-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>Financial Clarity</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            Bank Statement Analyzer for Financial Review
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Converting your statement into structured data is only the first step. Once transactions are structured, you can use our built-in <strong>bank statement analyzer</strong> to gain clear visibility into your operating finances:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
            <div className="flex items-center space-x-2 text-slate-900 font-semibold text-base">
              <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
                <BarChart3 className="h-5 w-5" />
              </div>
              <span>Cash-Flow Analysis</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Track net monthly operating margins by comparing total deposits against total withdrawals. View cash inflow versus outflow velocities to ensure your working capital remains healthy throughout the business cycle.
            </p>
          </div>

          <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
            <div className="flex items-center space-x-2 text-slate-900 font-semibold text-base">
              <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg">
                <PieChart className="h-5 w-5" />
              </div>
              <span>Transaction Categorization</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Automatically identify how your spending is distributed across categories like Software &amp; SaaS, Utilities, Professional Services, Inventory, and Meals, establishing clear expense visibility.
            </p>
          </div>

          <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
            <div className="flex items-center space-x-2 text-slate-900 font-semibold text-base">
              <div className="p-2 bg-violet-100 text-violet-700 rounded-lg">
                <Clock className="h-5 w-5" />
              </div>
              <span>Recurring Payments Detection</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Detect recurring merchant charges, ongoing subscriptions, and automatic annual renewals so you can audit unnecessary service fees and eliminate redundant overhead costs.
            </p>
          </div>

          <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
            <div className="flex items-center space-x-2 text-slate-900 font-semibold text-base">
              <div className="p-2 bg-amber-100 text-amber-700 rounded-lg">
                <FileCheck2 className="h-5 w-5" />
              </div>
              <span>Comprehensive Financial Review</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Perform thorough historical expenditure audits across multiple statement periods, pinpointing high-value transactions and identifying discrepancies before final bookkeeping closeouts.
            </p>
          </div>

        </div>

        <div className="p-4 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-600">
          <strong>Note:</strong> MyStatementAI provides analytical and bookkeeping summaries based strictly on historical transaction data extracted from your uploaded statements for accounting and business budgeting purposes.
        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <section id="faq-section" className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            Clear Answers
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Common questions about converting bank statement PDFs to Excel and CSV with MyStatementAI.
          </p>
        </div>

        <div className="max-w-4xl space-y-3">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-xs transition-all"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full p-5 text-left flex justify-between items-center text-sm sm:text-base font-semibold text-slate-900 hover:bg-slate-50/80 transition cursor-pointer"
                aria-expanded={openFaq === index}
              >
                <span className="pr-4">{faq.question}</span>
                {openFaq === index ? (
                  <ChevronUp className="h-5 w-5 text-blue-600 shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" />
                )}
              </button>
              {openFaq === index && (
                <div className="p-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section id="final-cta-section" className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 lg:p-16 text-center space-y-6 shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-white">
            Convert Your Bank Statement to Excel or CSV
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Extract transactions, verify starting and ending balances, and download clean, audit-ready spreadsheets in seconds.
          </p>
          <div className="pt-4">
            <button
              id="final-start-btn"
              onClick={scrollToConverter}
              className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-base shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all cursor-pointer inline-flex items-center space-x-2.5"
            >
              <span>Start Converting Free</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 12. INTERNAL RELEVANT LINKS */}
      <section id="internal-links-section" className="pt-4">
        <SeoInternalLinks currentView="bank-statement-converter" setView={setView} />
      </section>

    </div>
  );
}

