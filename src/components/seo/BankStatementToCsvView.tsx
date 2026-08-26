/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  FileText, 
  ArrowRight, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  Table, 
  Zap, 
  Database,
  Lock,
  Layers,
  FileCode
} from 'lucide-react';
import { ActiveView } from '../../types';
import { updateSeoMetadata } from '../../utils/seo';
import SeoInternalLinks from './SeoInternalLinks';

interface ViewProps {
  setView: (view: ActiveView) => void;
}

export default function BankStatementToCsvView({ setView }: ViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    updateSeoMetadata({
      title: 'Convert Bank Statement to CSV | QuickBooks, Xero & Sage Ready - StatementAI',
      description: 'Convert PDF bank statements to clean CSV format instantly. Compatible with QuickBooks, Xero, Wave, and Sage accounting ledgers. 99.5% accuracy.',
      canonicalPath: '/bank-statement-to-csv',
      keywords: 'bank statement to CSV, PDF to CSV bank statement, convert PDF statement to CSV, export bank statement to CSV, bank statement CSV accounting',
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            'name': 'StatementAI Bank Statement to CSV Converter',
            'applicationCategory': 'FinanceApplication',
            'operatingSystem': 'All',
            'description': 'Convert PDF bank statements into standard CSV format for quick import into bookkeeping and accounting software.',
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
                'name': 'Can I import the converted CSV directly into QuickBooks or Xero?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Yes. StatementAI outputs standard RFC 4180 CSV files with standard column headers (Date, Description, Amount / Debit, Credit, Balance) that are natively accepted by QuickBooks Online, Xero, Sage, Wave, and Zoho Books.'
                }
              },
              {
                '@type': 'Question',
                'name': 'How are commas and quotes inside transaction descriptions handled?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'All text fields containing commas or special characters are properly escaped and wrapped in standard double quotes, preventing row corruption or column shifting during software import.'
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
      q: 'Why is CSV the preferred format for accounting software?',
      a: 'Comma-Separated Values (CSV) is the universal lightweight data interchange format supported by virtually every accounting platform, ERP system, and database. Unlike complex proprietary files, CSV files can be imported directly into bank feed matchers without formatting conflicts.'
    },
    {
      q: 'Does StatementAI support both single amount column and split debit/credit formats?',
      a: 'Yes. In the preview dashboard, you can view your transactions with separated Debit and Credit columns or export them as unified signed amounts (+ for credits, - for debits) depending on your accounting software requirements.'
    },
    {
      q: 'What character encoding is used for international statements?',
      a: 'The output CSV is encoded in UTF-8 with standard newline delimiters (LF / CRLF), ensuring that international merchant names, accented characters, and currency symbols display flawlessly.'
    }
  ];

  return (
    <div id="bank-statement-to-csv-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      
      {/* Hero */}
      <header className="text-center max-w-3xl mx-auto space-y-6 pt-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/60 text-cyan-700 text-xs font-semibold">
          <FileText className="h-4 w-4" />
          <span>Accounting CSV Data Generator</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Convert PDF Bank Statements to Clean CSV
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Extract statement transactions into standard CSV files formatted for instant bank feed import into QuickBooks, Xero, Sage, and custom accounting databases.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              setView('converter');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold shadow-lg shadow-cyan-600/20 transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Convert Statement to CSV</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              setView('faq');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition cursor-pointer"
          >
            Read CSV FAQ
          </button>
        </div>
      </header>

      {/* Feature Grid */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl font-display font-bold text-slate-900">
            Engineered for Flawless Accounting Import
          </h2>
          <p className="text-sm text-slate-500">
            No broken delimiters, escaped text quotes, and standardized dates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-cyan-50 text-cyan-600 rounded-xl w-fit">
              <Table className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">RFC 4180 Compliant CSV</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Strictly compliant comma-separated formatting with quote escaping, ensuring zero syntax errors when importing into any general ledger.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit">
              <Database className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Universal Date Standard</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Standardizes regional date styles into ISO YYYY-MM-DD or standard accounting formats for seamless chronological reconciliation.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Audited Balance Accuracy</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cross-checks transaction rows against the bank opening and ending balance before building the CSV output.
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-6">
        <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 text-center">
          How to Convert Bank Statements to CSV
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-cyan-600 text-sm">Step 1: Upload File</span>
            <p>Upload digital or scanned bank statement PDFs into the converter. Multi-page statements are automatically merged.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-cyan-600 text-sm">Step 2: AI Parsing</span>
            <p>The parser separates debit/credit values, cleans descriptions, and reconciles balances.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-cyan-600 text-sm">Step 3: Download CSV</span>
            <p>Click "Export CSV" to download your ready-to-import comma-separated ledger file.</p>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="bg-cyan-50/60 border border-cyan-100 rounded-2xl p-6 space-y-2">
        <div className="flex items-center space-x-2 text-cyan-900 font-semibold text-sm">
          <ShieldCheck className="h-5 w-5 text-cyan-600 shrink-0" />
          <h2>Zero-Persistence Data Guarantee</h2>
        </div>
        <p className="text-xs text-slate-700 leading-relaxed">
          All financial data is processed strictly in volatile memory. No uploaded statement PDFs or extracted transaction rows are stored permanently on our servers.
        </p>
      </section>

      {/* FAQ */}
      <section className="space-y-6">
        <h2 className="text-2xl font-display font-bold text-slate-900 text-center">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-slate-200 rounded-xl bg-white overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 text-left flex justify-between items-center text-sm font-semibold text-slate-900 hover:bg-slate-50 transition cursor-pointer"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
              </button>
              {openFaq === idx && (
                <div className="p-4 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-3xl bg-slate-900 text-white p-8 text-center space-y-4">
        <h2 className="text-2xl font-display font-bold">Generate Bank Statement CSV Files Now</h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-lg mx-auto">
          Fast, accurate, and ready for your bookkeeping software.
        </p>
        <button
          onClick={() => {
            setView('converter');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-8 py-3.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold transition cursor-pointer"
        >
          Start CSV Conversion
        </button>
      </section>

      {/* Internal Links */}
      <SeoInternalLinks currentView="bank-statement-to-csv" setView={setView} />

    </div>
  );
}
