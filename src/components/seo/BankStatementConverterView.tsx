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
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Lock, 
  Clock, 
  FileText, 
  FileCode, 
  Check, 
  Table, 
  Zap, 
  Layers
} from 'lucide-react';
import { ActiveView } from '../../types';
import { updateSeoMetadata } from '../../utils/seo';
import SeoInternalLinks from './SeoInternalLinks';

interface ViewProps {
  setView: (view: ActiveView) => void;
}

export default function BankStatementConverterView({ setView }: ViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    updateSeoMetadata({
      title: 'Online Bank Statement Converter | PDF to Excel & CSV - StatementAI',
      description: 'Convert PDF bank statements to Excel, CSV, or JSON instantly. Accurate, AI-driven transaction table extraction with multi-currency and zero-storage privacy.',
      canonicalPath: '/bank-statement-converter',
      keywords: 'bank statement converter, online bank statement converter, AI bank statement converter, extract transactions from PDF, PDF bank statement converter',
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            'name': 'StatementAI Bank Statement Converter',
            'applicationCategory': 'FinanceApplication',
            'operatingSystem': 'All',
            'description': 'AI-driven online converter for PDF, scanned, and encrypted bank statements to Excel, CSV, and JSON spreadsheets.',
            'offers': {
              '@type': 'Offer',
              'price': '0',
              'priceCurrency': 'USD'
            }
          },
          {
            '@type': 'FAQPage',
            'mainEntity': [
              {
                '@type': 'Question',
                'name': 'What is a bank statement converter?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'A bank statement converter is a software tool that extracts transaction data from flat PDF, scanned, or digital financial statements and transforms it into editable structured spreadsheets like Excel (XLSX), CSV, or JSON.'
                }
              },
              {
                '@type': 'Question',
                'name': 'How accurate is the AI bank statement conversion?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'StatementAI uses layout-aware neural extraction that maintains 99.5% accuracy, automatically performing double-entry arithmetic checks to verify that total debits, credits, and starting balances match the statement closing balance.'
                }
              },
              {
                '@type': 'Question',
                'name': 'Can I convert statements from any bank worldwide?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Yes. StatementAI is built to recognize universal financial tables regardless of layout variations, date formats (DD/MM/YYYY vs MM/DD/YYYY), or currency designations.'
                }
              },
              {
                '@type': 'Question',
                'name': 'Are my financial documents kept safe and private?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Yes. Uploaded files are processed in ephemeral memory and discarded immediately upon completion. All data transmission is encrypted via 256-bit TLS.'
                }
              }
            ]
          }
        ]
      }
    });
  }, []);

  const faqs = [
    {
      q: 'What is a bank statement converter and why do I need one?',
      a: 'Financial institutions issue monthly account statements in non-editable PDF formats to preserve visual formatting. When bookkeepers, accountants, or business owners need to reconcile accounts or import records into accounting software, manual retyping is slow and error-prone. A bank statement converter automatically scans the document, isolates transaction tables, and outputs clean columns for dates, descriptions, references, debits, credits, and running balances.'
    },
    {
      q: 'How does StatementAI handle different date formats and currencies?',
      a: 'Our converter automatically detects local date notations such as ISO YYYY-MM-DD, European DD/MM/YYYY, and American MM/DD/YYYY. It also parses standard currency symbols and ISO codes (USD, EUR, GBP, CAD, AUD, JPY, INR, and others) without altering original numeric precision.'
    },
    {
      q: 'Can I extract multi-page statements with varying headers?',
      a: 'Yes. The converter reconstructs split tables across multiple pages, filtering out repetitive headers, summary boxes, and disclaimers so your final spreadsheet contains a continuous, unbroken transaction log.'
    },
    {
      q: 'Does it support password-protected and scanned statement files?',
      a: 'Yes. For encrypted PDFs, the converter decrypts files client-side with your password before parsing. For scanned paper printouts or photos, our built-in OCR engine detects printed text and table borders with high precision.'
    }
  ];

  return (
    <div id="bank-statement-converter-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      
      {/* 1. Hero Section */}
      <header className="text-center max-w-3xl mx-auto space-y-6 pt-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold">
          <Sparkles className="h-4 w-4" />
          <span>Worldwide AI Financial Document Parser</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          AI Bank Statement Converter to Excel, CSV & JSON
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Convert PDF bank statements, transaction receipts, and digital account summaries into clean, categorized spreadsheets in seconds. 99.5% accuracy with mathematical balance verification.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              setView('converter');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Launch Statement Converter</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              setView('faq');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition cursor-pointer"
          >
            Explore FAQ
          </button>
        </div>
      </header>

      {/* 2. Key Capabilities Grid */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl font-display font-bold text-slate-900">
            Why Professionals Choose StatementAI
          </h2>
          <p className="text-sm text-slate-500">
            Engineered specifically for financial data structures and double-entry accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Instant AI Extraction</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Upload multi-page PDFs or image scans. Our layout-aware engine extracts complete transaction tables in seconds, avoiding manual copy-paste errors.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Balance Integrity Verification</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              The converter mathematically checks: Starting Balance + Total Deposits - Total Withdrawals = Ending Balance, alerting you to any omitted rows.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
            <div className="p-3 bg-violet-50 text-violet-600 rounded-xl w-fit">
              <Lock className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Ephemeral Privacy Architecture</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Documents are processed in memory and immediately discarded. No permanent file retention, no data mining, and complete 256-bit encryption.
            </p>
          </div>
        </div>
      </section>

      {/* 3. How It Works Step by Step */}
      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
            Simple 3-Step Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            How the Bank Statement Converter Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-mono font-bold text-sm">
                1
              </span>
              <h3 className="font-semibold text-base text-slate-900">Upload Statement</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed pl-11">
              Drag and drop your PDF statement, scanned document, or image file into the converter box. Enter your PDF password if the file is encrypted.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-mono font-bold text-sm">
                2
              </span>
              <h3 className="font-semibold text-base text-slate-900">AI Parsing & Audit</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed pl-11">
              The neural parser detects credit/debit columns, normalizes transaction dates, assigns intelligent categories, and verifies statement totals.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-mono font-bold text-sm">
                3
              </span>
              <h3 className="font-semibold text-base text-slate-900">Export Spreadsheet</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed pl-11">
              Download your structured file as Excel (.xlsx), standard CSV, or developer-friendly JSON for instant import into QuickBooks, Xero, or spreadsheets.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Supported Formats Matrix */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl font-display font-bold text-slate-900">
            Supported Input and Output Formats
          </h2>
          <p className="text-sm text-slate-500">
            Comprehensive compatibility with digital accounting workflows worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="font-semibold text-base text-slate-900 flex items-center space-x-2">
              <FileText className="h-5 w-5 text-blue-600" />
              <span>Input Formats</span>
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span><strong>Native Digital PDF:</strong> Standard monthly statement PDFs from any bank or credit card.</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span><strong>Password-Protected PDF:</strong> Encrypted statements unlocked securely client-side.</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span><strong>Scanned Documents & Photos:</strong> High-resolution OCR for JPG, PNG, and scanned PDFs.</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="font-semibold text-base text-slate-900 flex items-center space-x-2">
              <FileSpreadsheet className="h-5 w-5 text-emerald-600" />
              <span>Output Formats</span>
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span><strong>Excel (.XLSX):</strong> Formatted workbooks with numeric cell types and summary headers.</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span><strong>CSV (.CSV):</strong> Universal comma-separated values compatible with all accounting packages.</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span><strong>JSON (.JSON):</strong> Standardized payload arrays with metadata for custom API workflows.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Privacy & Security Notice */}
      <section className="bg-blue-50/60 border border-blue-100 rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex items-center space-x-3 text-blue-900 font-semibold text-base">
          <ShieldCheck className="h-5 w-5 text-blue-600 shrink-0" />
          <h2>Security & Confidential Processing</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          StatementAI treats all financial data with strict confidentiality. Files are parsed using server-isolated, memory-only pipelines. No user statement files are permanently stored or shared with external third parties. Client-side decryption ensures sensitive PDF passwords remain strictly within your browser environment.
        </p>
      </section>

      {/* 6. FAQ Accordion */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl font-display font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-500">
            Answers to common questions regarding bank statement conversion.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-slate-200 rounded-xl bg-white overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full p-4 text-left flex justify-between items-center text-sm font-semibold text-slate-900 hover:bg-slate-50 transition cursor-pointer"
              >
                <span>{faq.q}</span>
                {openFaq === index ? (
                  <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
                )}
              </button>
              {openFaq === index && (
                <div className="p-4 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 7. Conversion CTA Banner */}
      <section className="rounded-3xl bg-slate-900 text-white p-8 md:p-12 text-center space-y-6">
        <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">
          Ready to Convert Your Bank Statements?
        </h2>
        <p className="text-slate-300 text-sm max-w-xl mx-auto leading-relaxed">
          Upload any bank or financial statement PDF to convert it into clean Excel, CSV, or JSON instantly.
        </p>
        <div>
          <button
            onClick={() => {
              setView('converter');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg transition cursor-pointer"
          >
            Start Free Conversion
          </button>
        </div>
      </section>

      {/* 8. Cross-Internal Links */}
      <SeoInternalLinks currentView="bank-statement-converter" setView={setView} />

    </div>
  );
}
