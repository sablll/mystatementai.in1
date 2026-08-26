/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  FileSpreadsheet, 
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
  Sparkles
} from 'lucide-react';
import { ActiveView } from '../../types';
import { updateSeoMetadata } from '../../utils/seo';
import SeoInternalLinks from './SeoInternalLinks';

interface ViewProps {
  setView: (view: ActiveView) => void;
}

export default function BankStatementToExcelView({ setView }: ViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    updateSeoMetadata({
      title: 'Bank Statement to Excel Converter | Instant Spreadsheet Export - StatementAI',
      description: 'Convert any digital or scanned bank statement into structured Microsoft Excel (.xlsx) workbooks. Instant reconciliation with zero data retention.',
      canonicalPath: '/bank-statement-to-excel',
      keywords: 'bank statement to Excel, statement PDF to spreadsheet, convert PDF statement to Excel, bank statement spreadsheet converter, financial statement to Excel',
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            'name': 'StatementAI Bank Statement to Excel Converter',
            'applicationCategory': 'FinanceApplication',
            'operatingSystem': 'All',
            'description': 'Convert bank statements into structured Excel workbooks with accurate debit/credit categorization and automated balance auditing.',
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
                'name': 'Can I export bank statements directly into Microsoft Excel?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Yes. StatementAI parses your bank statements and outputs native .xlsx Excel files with formatted tables, separate credit/debit columns, and automated category labeling.'
                }
              },
              {
                '@type': 'Question',
                'name': 'What data columns are included in the Excel export?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'The standard output includes Transaction Date, Narration / Description, Category, Reference Number, Debit / Withdrawal, Credit / Deposit, and Running Balance.'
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
      q: 'How does StatementAI structure the Excel worksheet?',
      a: 'The output worksheet contains a clear metadata header (Bank / Institution Name, Account Identifier, Statement Period, Opening & Closing Balances) followed by an organized, sortable table of itemized transactions.'
    },
    {
      q: 'Can I customize the categories before exporting to Excel?',
      a: 'Yes. In the interactive preview screen, you can inspect transactions, modify categories or descriptions, and download your customized Excel sheet.'
    },
    {
      q: 'Is there a limit on how many statement pages I can convert to Excel?',
      a: 'The converter effortlessly handles multi-page monthly, quarterly, or annual statement documents up to 100 pages per file.'
    }
  ];

  return (
    <div id="bank-statement-to-excel-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      
      {/* Hero */}
      <header className="text-center max-w-3xl mx-auto space-y-6 pt-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold">
          <FileSpreadsheet className="h-4 w-4" />
          <span>Direct Excel Spreadsheet Generator</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Convert Any Bank Statement to Excel Workbook
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Turn PDF account statements into fully formatted, math-verified Excel workbooks ready for financial auditing, tax prep, and budgeting.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              setView('converter');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Convert Statement to Excel</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              setView('faq');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition cursor-pointer"
          >
            Supported Features FAQ
          </button>
        </div>
      </header>

      {/* Feature Grid */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl font-display font-bold text-slate-900">
            Professional Excel Export Features
          </h2>
          <p className="text-sm text-slate-500">
            Designed for financial analysts, bookkeepers, and corporate controllers worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit">
              <Table className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Structured Data Columns</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Clean separation of Date, Payee / Description, Reference Number, Category, Debit, Credit, and Balance.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Smart Category Tagging</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Auto-assigns accounting categories (Revenue, Payroll, Utilities, Software, Rent) for effortless ledger allocation.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-violet-50 text-violet-600 rounded-xl w-fit">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Math Reconciliation Check</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Automatic validation ensures starting balance + deposits - withdrawals exactly matches ending balance.
            </p>
          </div>
        </div>
      </section>

      {/* How to use */}
      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-6">
        <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 text-center">
          How to Convert Bank Statements to Excel
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-blue-600 text-sm">1. Upload Statement</span>
            <p>Upload your PDF statement or image scan. Encrypted files can be unlocked directly with your password.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-blue-600 text-sm">2. AI Extraction</span>
            <p>Our neural model extracts all rows, verifies sums, and standardizes multi-page tables.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-blue-600 text-sm">3. Download XLSX</span>
            <p>Download your ready-to-use Excel sheet or customize column values in the interactive dashboard.</p>
          </div>
        </div>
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

      {/* Conversion Banner */}
      <section className="rounded-3xl bg-slate-900 text-white p-8 text-center space-y-4">
        <h2 className="text-2xl font-display font-bold">Convert Your Statement to Excel in Seconds</h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-lg mx-auto">
          Start converting your monthly statements into structured Excel workbooks today.
        </p>
        <button
          onClick={() => {
            setView('converter');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition cursor-pointer"
        >
          Open Statement Converter
        </button>
      </section>

      {/* Internal Links */}
      <SeoInternalLinks currentView="bank-statement-to-excel" setView={setView} />

    </div>
  );
}
