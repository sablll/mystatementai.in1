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
  TrendingUp,
  Receipt,
  BookOpen,
  CreditCard,
  Cpu,
  Database,
  AlertCircle,
  Table,
  CheckCircle,
  FileCode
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
      question: 'What is an AI bank statement converter?',
      answer: 'An AI bank statement converter is an intelligent software tool that utilizes machine learning and layout-aware computer vision to extract transaction data from static PDF, scanned, or digital financial statements into structured, editable formats like Microsoft Excel (.xlsx), CSV, and JSON. Unlike basic text copy-paste, an AI converter understands table headers, multi-line transaction narratives, debit/credit alignments, and running balance sequences across complex multi-page documents.'
    },
    {
      question: 'What solution converts financial statement files into structured records?',
      answer: 'An automated AI bank statement engine is the purpose-built solution that converts financial statement files into structured records. By combining spatial document geometry, contextual field recognition, optical character recognition (OCR), and double-entry mathematical balance audits, the engine parses unstructured PDFs or images into standardized rows and columns (Date, Description, Category, Reference, Debit, Credit, Balance) ready for databases and accounting software.'
    },
    {
      question: 'Can an AI bank statement generator create Excel or CSV files from PDFs?',
      answer: 'Yes. When users search for an "AI bank statement generator", they typically need an engine that automatically generates clean, formatted Excel or CSV files from raw statement PDFs. MyStatementAI processes your bank statement document and generates an organized spreadsheet where amounts are preserved as numeric values, allowing instant formulas, sorting, and seamless import into accounting platforms like QuickBooks or Xero.'
    },
    {
      question: 'What is the role of a bank statement engine?',
      answer: 'A bank statement engine is the underlying algorithmic pipeline responsible for analyzing statement geometry, identifying table boundaries, isolating individual transaction lines, classifying cash inflows and outflows, and verifying mathematical integrity. MyStatementAI\'s engine checks that Opening Balance + Total Deposits - Total Withdrawals equals the Ending Balance, ensuring financial accuracy before you export.'
    },
    {
      question: 'Can AI make or generate fake bank statements?',
      answer: 'No. MyStatementAI does not create, generate, or forge fake bank statements, altered balances, or counterfeit financial documents. MyStatementAI functions strictly as an authentic financial document extraction and conversion engine that transforms legitimate bank statement PDFs into structured Excel, CSV, and JSON records for legitimate accounting, tax preparation, audit, and budgeting purposes.'
    },
    {
      question: 'How do I convert a bank statement PDF to Excel or CSV?',
      answer: 'Converting is a simple 4-step process: (1) Upload your bank statement PDF to the converter workspace on this page, (2) The AI statement engine automatically parses transactions and verifies balances, (3) Inspect your transactions in the interactive preview table, and (4) Click "Download Excel (.xlsx)" or "Download CSV" to save the structured file directly to your device.'
    },
    {
      question: 'Does the converter support scanned paper statements or photo captures?',
      answer: 'Yes. MyStatementAI includes specialized financial OCR (Optical Character Recognition) trained to recognize typography on scanned paper statements, smartphone photo captures, and slightly tilted or low-contrast document pages, converting them into clean digital records.'
    },
    {
      question: 'Is my financial statement data kept private and secure?',
      answer: 'Security is a top priority. All communications use 256-bit TLS encryption, files are processed ephemerally in volatile memory strictly for the duration of the conversion, and password-protected PDFs are unlocked client-side directly in your browser. Uploaded documents are never permanently stored, harvested, or sold.'
    },
    {
      question: 'Which banks are supported by MyStatementAI?',
      answer: 'Because MyStatementAI uses a layout-agnostic AI model rather than rigid static templates, it supports statements from virtually any financial institution globally, including Chase, Bank of America, Wells Fargo, Citibank, Capital One, HSBC, Barclays, RBC, TD Bank, Commonwealth Bank, ANZ, SBI, HDFC, ICICI, neobanks, and regional credit unions.'
    }
  ];

  useEffect(() => {
    updateSeoMetadata({
      title: 'AI Bank Statement Converter – PDF to Excel & CSV | MyStatementAI',
      description: 'Convert bank statements with AI into structured Excel, CSV, or JSON. Extract transaction records, verify balances, and automate financial data entry.',
      canonicalPath: '/bank-statement-converter',
      keywords: 'AI bank statement converter, AI bank statement, AI bank statement generator, bank statement maker AI, bank statements AI, bank statement engine, what solution converts financial statement files into structured records, bank statement PDF to Excel, bank statement to CSV, convert bank statement to Excel, convert bank statement to CSV, free bank statement converter, bank statement analyzer',
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            'name': 'MyStatementAI - AI Bank Statement Converter',
            'url': 'https://www.mystatementai.in/bank-statement-converter',
            'applicationCategory': 'FinanceApplication',
            'operatingSystem': 'All',
            'browserRequirements': 'Requires JavaScript. Compatible with all modern web browsers.',
            'description': 'AI bank statement converter engine that converts PDF and scanned financial statement files into structured Excel (XLSX), CSV, and JSON records.',
            'offers': {
              '@type': 'Offer',
              'price': '0',
              'priceCurrency': 'USD'
            },
            'featureList': [
              'AI Bank Statement Engine with Spatial Coordinate Extraction',
              'PDF Bank Statement to Excel (XLSX) Conversion',
              'Bank Statement to CSV Export for Accounting Ledgers',
              'Structured Financial Record Generation',
              'Double-Entry Mathematical Balance Audit',
              'Client-Side Password Protected PDF Unlocking',
              'Scanned Statement OCR Support'
            ]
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
                'name': 'AI Bank Statement Converter',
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
          <span>Next-Gen Financial Document Processing Engine</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-tight">
          AI Bank Statement Converter – PDF to Excel &amp; CSV
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
          Convert your bank statement PDF into structured Excel, CSV, or JSON transaction records in seconds with our intelligent financial parsing engine.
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
            <span>Structured Excel (.xlsx) &amp; CSV</span>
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
            <span>Browser-Based &amp; Instant</span>
          </span>
        </div>
      </section>

      {/* 2. INTERACTIVE CONVERTER WORKSPACE */}
      <section 
        id="interactive-converter-section" 
        className="scroll-mt-20 bg-slate-50/70 border border-slate-200/90 rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xs space-y-6"
      >
        <div className="max-w-3xl mx-auto text-center space-y-2 pt-2">
          <div className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600">
            <Zap className="h-3.5 w-3.5" />
            <span>Interactive Conversion Workspace</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Upload Your Bank Statement to Begin
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Drag and drop your PDF bank statement below, or explore a preloaded demo statement to test the conversion process immediately.
          </p>
        </div>

        {/* Embedded working ConverterView */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <ConverterView disableSeoSync={true} />
        </div>
      </section>

      {/* 3. WHAT IS AN AI BANK STATEMENT CONVERTER? */}
      <section id="what-is-ai-converter" className="space-y-6">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            Technology &amp; Fundamentals
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            What is an AI Bank Statement Converter?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
            <p>
              An <strong>AI bank statement converter</strong> is an advanced financial document processing tool designed to transform static, unstructured PDF or scanned statements into editable, machine-readable spreadsheets such as Microsoft Excel (.xlsx), CSV, and JSON.
            </p>
            <p>
              Traditional PDF files are built strictly for visual presentation and print fidelity. When banks issue monthly account statements, text is stored as isolated coordinates and visual glyphs without any underlying table structure. When someone attempts to manually copy and paste from an <strong>AI bank statement</strong> or PDF file into a spreadsheet, data inevitably becomes corrupted: merchant names break across multiple rows, debits and credits merge into single columns, and numeric decimals lose their mathematical properties.
            </p>
            <p>
              By leveraging modern <strong>bank statements AI</strong>, MyStatementAI analyzes the geometric layout of the document. It understands where transaction tables begin and end, maps multi-line vendor descriptions into single clean entries, isolates debit and credit columns, and reconstructs running balances with complete financial integrity.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
            <h3 className="font-semibold text-slate-900 text-base flex items-center space-x-2">
              <FileCheck2 className="h-5 w-5 text-blue-600" />
              <span>How AI Extraction Restores Structure</span>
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
              Structured transaction records eliminate hours of manual bookkeeping and ensure mathematical integrity across accounting periods.
            </p>
          </div>
        </div>
      </section>

      {/* 4. THE CORE BANK STATEMENT ENGINE: HOW AI EXTRACTS TRANSACTIONS */}
      <section id="bank-statement-engine-section" className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xs space-y-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600">
            <Cpu className="h-4 w-4" />
            <span>Intelligent Extraction Pipeline</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            The Bank Statement Engine: How AI Extracts Transactions
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            The proprietary <strong>bank statement engine</strong> behind MyStatementAI combines computer vision, spatial geometry, and mathematical verification algorithms:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              1
            </div>
            <h3 className="font-semibold text-slate-900 text-base">
              Spatial Layout Analysis
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              The engine identifies table boundaries, line coordinates, and recurring headers and footers across every page, isolating transactions from promotional banners and legal disclosures.
            </p>
          </div>

          <div className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center font-bold">
              2
            </div>
            <h3 className="font-semibold text-slate-900 text-base">
              Semantic Field Classification
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Machine learning classifiers detect transaction dates, merchant descriptions, check numbers, withdrawal debits, deposit credits, and running balances regardless of column ordering.
            </p>
          </div>

          <div className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              3
            </div>
            <h3 className="font-semibold text-slate-900 text-base">
              Mathematical Balance Audit
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              The engine runs double-entry audits: Opening Balance + Total Deposits - Total Withdrawals = Ending Balance. Every individual transaction row is verified against the incremental running balance.
            </p>
          </div>

          <div className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
              4
            </div>
            <h3 className="font-semibold text-slate-900 text-base">
              Financial OCR for Scans
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              For scanned documents or photographed statements, high-resolution optical character recognition trained on financial fonts accurately extracts numbers, currency codes, and decimal points.
            </p>
          </div>

        </div>

        {/* Visual Engine Flow Diagram in CSS/SVG */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-2">
              <Cpu className="h-5 w-5 text-blue-400" />
              <span className="font-mono text-sm font-bold text-slate-200">AI Bank Statement Engine Architecture</span>
            </div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-2.5 py-1 rounded-full">
              Automated 4-Stage Pipeline
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-center">
            <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl space-y-2">
              <span className="text-xs font-mono text-slate-400 uppercase block">Input File</span>
              <div className="font-bold text-white text-sm">Unstructured Statement PDF / Scan</div>
              <p className="text-xs text-slate-400">Disconnected text coordinates, variable column structures</p>
            </div>

            <div className="bg-blue-950/60 border border-blue-800/60 p-4 rounded-xl space-y-2 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-mono px-2 py-0.5 rounded-full uppercase">
                Active Processing
              </div>
              <span className="text-xs font-mono text-blue-400 uppercase block">Engine Core</span>
              <div className="font-bold text-blue-200 text-sm">AI Layout Model + Balance Audit</div>
              <p className="text-xs text-slate-300">Spatial parsing, table extraction, mathematical checksum</p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl space-y-2">
              <span className="text-xs font-mono text-slate-400 uppercase block">Output Data</span>
              <div className="font-bold text-emerald-400 text-sm">Structured Excel / CSV / JSON</div>
              <p className="text-xs text-slate-400">Standardized ledger records ready for accounting import</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHAT SOLUTION CONVERTS FINANCIAL STATEMENT FILES INTO STRUCTURED RECORDS? */}
      <section id="what-solution-converts-files" className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            Search Solution Guide
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            What Solution Converts Financial Statement Files into Structured Records?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            When organizations ask <em>&quot;what solution converts financial statement files into structured records?&quot;</em>, the answer is an <strong>AI-powered financial document processing engine</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 text-slate-600 leading-relaxed text-sm">
            <p>
              In traditional accounting workflows, teams faced an unpleasant trade-off: either pay staff to manually key in thousands of line items or rely on rigid, template-based screen scrapers that break every time a bank updates its fonts or column layout.
            </p>
            <p>
              <strong>MyStatementAI</strong> represents the modern solution that automates this entire pipeline. By utilizing layout-agnostic neural models, it ingests arbitrary financial statement files—whether they are checking account statements, corporate savings statements, credit card statements, or merchant summaries—and converts them into structured database-ready records.
            </p>
            <div className="space-y-2 pt-2">
              <h3 className="font-semibold text-slate-900 text-sm">Key Capabilities of a Modern Conversion Solution:</h3>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>Format Agnostic:</strong> Ingests native digital PDFs, scanned paper documents, high-contrast photos, and password-protected files.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>Automatic Normalization:</strong> Standardizes diverse date formats (MM/DD/YYYY, DD/MM/YYYY, ISO 8601) and currency symbols.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>Multi-Format Output:</strong> Exports to Microsoft Excel (.xlsx), universal CSV, or clean programmatic JSON.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>Integrity Check:</strong> Verifies transaction totals mathematically against bank-provided opening and ending balances.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
            <h3 className="font-semibold text-slate-900 text-sm">
              Conversion Solutions Compared
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-mono text-[11px]">
                    <th className="py-2 font-medium">Method</th>
                    <th className="py-2 font-medium">Speed</th>
                    <th className="py-2 font-medium">Accuracy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr>
                    <td className="py-2.5 font-medium text-slate-700">Manual Keying</td>
                    <td className="py-2.5 text-rose-600 font-medium">30–60 mins</td>
                    <td className="py-2.5 text-rose-600">Human errors (3–5%)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-medium text-slate-700">Static Regex/Templates</td>
                    <td className="py-2.5 text-amber-600 font-medium">Fast</td>
                    <td className="py-2.5 text-amber-600">Breaks on new layouts</td>
                  </tr>
                  <tr className="bg-blue-50/70 font-semibold text-blue-950">
                    <td className="py-2.5 pl-2 text-blue-700">MyStatementAI Engine</td>
                    <td className="py-2.5 text-emerald-600">&lt; 10 seconds</td>
                    <td className="py-2.5 text-emerald-600">99.5% + Math Audit</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-slate-500 leading-normal border-t border-slate-100 pt-3">
              Automated conversion eliminates the operational bottleneck of processing financial statements for accounting, loan review, and audits.
            </p>
          </div>
        </div>
      </section>

      {/* 6. AI BANK STATEMENT GENERATOR & MAKER AI EXPLAINED */}
      <section id="ai-generator-maker-section" className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-10 space-y-6">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600">
            <Sparkles className="h-4 w-4" />
            <span>Search Intent &amp; Ethical Processing</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            AI Bank Statement Generator &amp; Bank Statement Maker AI
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Understanding the genuine utility of an <strong>AI bank statement generator</strong> for generating structured accounting files from financial documents.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
            <h3 className="font-semibold text-slate-900 text-base">
              Generating Structured Records from Raw Statements
            </h3>
            <p>
              When professionals search for an <strong>AI bank statement generator</strong> or <strong>bank statement maker AI</strong>, they are seeking an automated tool that can <em>generate structured spreadsheets and database records</em> from disorganized or locked statement files.
            </p>
            <p>
              Rather than spending days manually building spreadsheets, MyStatementAI generates clean Excel (.xlsx) workbooks, standardized CSV ledgers, and JSON records directly from your source PDF files. This generation process preserves column alignment, computes opening and ending balances, and organizes transactions into neat categorical buckets.
            </p>
          </div>

          <div className="bg-white border border-amber-200/90 rounded-2xl p-6 shadow-xs space-y-3">
            <div className="flex items-center space-x-2 text-amber-800 font-semibold text-sm">
              <AlertCircle className="h-5 w-5 text-amber-600 shrink-0" />
              <span>Ethical Statement Extraction Notice</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              MyStatementAI is an authentic data extraction and conversion technology for financial documents. It does <strong>not</strong> generate fake, forged, or altered bank statements. 
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              We empower accountants, bookkeepers, business owners, and individuals to safely unlock and analyze the data contained within their legitimate financial records without risk of tampering.
            </p>
            <div className="pt-2">
              <button
                onClick={scrollToConverter}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 underline flex items-center space-x-1 cursor-pointer"
              >
                <span>Generate structured Excel from your statement now</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW TO CONVERT PDF BANK STATEMENTS INTO EXCEL OR CSV (4 STEPS) */}
      <section id="how-to-convert-section" className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            Step-by-Step Guide
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            How to Convert PDF Bank Statements into Excel or CSV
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
              AI Engine Parses Rows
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
              Review Transactions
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

      {/* 8. CONVERT BANK STATEMENT PDF TO EXCEL */}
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
            Need dedicated guides for specific spreadsheets? Explore our specialized <button onClick={() => { setView('pdf-bank-statement-to-excel'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="font-semibold underline hover:text-blue-700 cursor-pointer">PDF bank statement to Excel converter</button> and <button onClick={() => { setView('bank-statement-to-excel'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="font-semibold underline hover:text-blue-700 cursor-pointer">bank statement PDF to Excel</button> pages.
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

      {/* 9. CONVERT BANK STATEMENT PDF TO CSV */}
      <section id="pdf-to-csv-section" className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xs space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            Universal Accounting Standard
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
              When importing ledger transactions into accounting platforms like QuickBooks Online, Xero, Sage, or Wave, a clean <strong>PDF to CSV</strong> conversion is mandatory. Most accounting engines do not parse raw PDFs or complex workbook macros.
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

      {/* 10. WHO CAN BENEFIT FROM AUTOMATED BANK STATEMENT PROCESSING? */}
      <section id="who-can-use-section" className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            Audience &amp; Workflows
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            Who Can Benefit from Automated Bank Statement Processing?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            From sole proprietors to enterprise accounting departments, converting bank statements to structured formats speeds up financial record-keeping across industries:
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
            <h3 className="font-semibold text-slate-900 text-base">Loan &amp; Credit Underwriters</h3>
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

      {/* 11. WHY CONVERT A BANK STATEMENT TO EXCEL OR CSV? */}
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
            <strong>Reducing manual data entry:</strong> Manual transcription of bank statements consumes an average of 45 minutes per document and carries an error rate of 3–5%. Automated parsing reduces this to seconds with high mathematical precision.
          </p>
        </div>
      </section>

      {/* 12. BANK STATEMENT ANALYZER */}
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

      {/* 13. FAQ SECTION */}
      <section id="faq-section" className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            Clear Answers
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Common questions about AI bank statement conversion, file generation, and financial data extraction with MyStatementAI.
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

      {/* 14. FINAL CTA */}
      <section id="final-cta-section" className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 lg:p-16 text-center space-y-6 shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-white">
            Convert Your Bank Statement to Excel or CSV
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Extract transactions, verify starting and ending balances, and download clean, audit-ready spreadsheets in seconds with our AI engine.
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

      {/* 15. INTERNAL RELEVANT LINKS */}
      <section id="internal-links-section" className="pt-4">
        <SeoInternalLinks currentView="bank-statement-converter" setView={setView} />
      </section>

    </div>
  );
}
