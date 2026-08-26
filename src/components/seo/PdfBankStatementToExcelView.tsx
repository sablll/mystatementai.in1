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
  Calculator,
  Lock,
  Layers,
  FileCheck
} from 'lucide-react';
import { ActiveView } from '../../types';
import { updateSeoMetadata } from '../../utils/seo';
import SeoInternalLinks from './SeoInternalLinks';

interface ViewProps {
  setView: (view: ActiveView) => void;
}

export default function PdfBankStatementToExcelView({ setView }: ViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    updateSeoMetadata({
      title: 'Convert PDF Bank Statement to Excel (XLSX) | Fast & Accurate - StatementAI',
      description: 'Convert PDF bank statements to Excel XLSX spreadsheets automatically. Preserve clean transaction tables, credit/debit columns, and running balances with 99.5% accuracy.',
      canonicalPath: '/pdf-bank-statement-to-excel',
      keywords: 'pdf bank statement to excel, convert bank statement PDF to Excel, PDF to Excel bank statement, convert PDF statement to Excel, statement PDF to spreadsheet',
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            'name': 'StatementAI PDF Bank Statement to Excel Converter',
            'applicationCategory': 'FinanceApplication',
            'operatingSystem': 'All',
            'description': 'Online tool to convert PDF bank statements to Excel (.xlsx) workbooks with preserved column formatting and verified balances.',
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
                'name': 'How do I convert a PDF bank statement into an Excel spreadsheet?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Upload your PDF statement into StatementAI. The converter detects table columns, cleans transaction narrations, separates credits and debits into numeric values, and lets you download a ready-to-use .xlsx file.'
                }
              },
              {
                '@type': 'Question',
                'name': 'Are currency numbers formatted as real numbers in Excel?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Yes. Amounts are converted into true numeric cells (not plain strings), enabling you to write SUM formulas, pivot tables, and filters immediately.'
                }
              },
              {
                '@type': 'Question',
                'name': 'How are multi-page PDF statements handled?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Multi-page statements are automatically merged into a single continuous worksheet, removing recurring headers and page numbering so your data is uninterrupted.'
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
      q: 'Why does normal copy-pasting from a PDF to Excel fail?',
      a: 'PDF documents store text as visual layout coordinates rather than logical tabular rows. When you copy-paste from a PDF into Excel, text from multiple columns frequently clumps into a single cell, decimal amounts get misaligned, and multi-line narrations break row consistency. StatementAI reconstructs the underlying tabular structure using computer vision and financial heuristics.'
    },
    {
      q: 'Are deposits and withdrawals separated into distinct columns?',
      a: 'Yes. StatementAI detects whether your bank uses dual-column (Debit / Credit) or single-column (+/- signed amount) conventions and standardizes them into structured numeric columns in Excel.'
    },
    {
      q: 'Can I open the downloaded .xlsx file in Google Sheets, Apple Numbers, and LibreOffice?',
      a: 'Yes. The generated file adheres to the standard OpenXML Spreadsheet (.xlsx) specification, making it 100% compatible with Microsoft Excel (all versions), Google Sheets, Apple Numbers, and LibreOffice Calc.'
    },
    {
      q: 'How does StatementAI ensure zero math errors in the generated Excel file?',
      a: 'Every conversion undergoes automated balance reconciliation: the algorithm validates that the opening balance plus net transaction sum equals the statement closing balance. If a scan is degraded or a line is missing, the system prompts for verification.'
    }
  ];

  return (
    <div id="pdf-to-excel-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      
      {/* Hero */}
      <header className="text-center max-w-3xl mx-auto space-y-6 pt-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/60 text-emerald-700 text-xs font-semibold">
          <FileSpreadsheet className="h-4 w-4" />
          <span>Automated Excel (.XLSX) Generation</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Convert PDF Bank Statements to Excel Spreadsheet
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Extract transaction tables from multi-page PDF bank statements directly into native Microsoft Excel (.xlsx) format with clean columns and verified math.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              setView('converter');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Convert to Excel Now</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              setView('faq');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition cursor-pointer"
          >
            View FAQ
          </button>
        </div>
      </header>

      {/* Feature Highlights */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl font-display font-bold text-slate-900">
            Engineered for Accurate Financial Modeling in Excel
          </h2>
          <p className="text-sm text-slate-500">
            No scrambled cells, no missing decimals, and no broken rows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit">
              <Calculator className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Native Numeric Formatting</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Amounts are stored as numeric floating-point values so that formulas like `=SUM()`, `=AVERAGE()`, and pivot tables calculate immediately without manual formatting.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit">
              <Table className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Multi-Page Table Stitching</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Eliminate repetitive page headers, statement footers, and page numbers. Your transactions appear in a single, uninterrupted tabular sheet.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-violet-50 text-violet-600 rounded-xl w-fit">
              <FileCheck className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Clean Transaction Narrations</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Multi-line descriptions, reference codes, and merchant tags are intelligently merged into single clean description fields without wrapping breaks.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison Table: Copy-Paste vs StatementAI */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6">
        <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 text-center">
          Manual PDF Copy-Paste vs. StatementAI Excel Conversion
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                <th className="p-3.5 font-bold">Feature</th>
                <th className="p-3.5 font-bold text-rose-600">Manual Copy-Paste</th>
                <th className="p-3.5 font-bold text-emerald-600">StatementAI Converter</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              <tr>
                <td className="p-3.5 font-medium text-slate-900">Column Alignment</td>
                <td className="p-3.5 text-rose-600">Columns frequently merge into single cells</td>
                <td className="p-3.5 text-emerald-600 font-semibold">Strictly separated date, description, debit, credit, balance</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-slate-900">Multi-page statements</td>
                <td className="p-3.5 text-rose-600">Manual page-by-page copying required</td>
                <td className="p-3.5 text-emerald-600 font-semibold">Automatic continuous multi-page consolidation</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-slate-900">Number formatting</td>
                <td className="p-3.5 text-rose-600">Pasted as text strings (formulas fail)</td>
                <td className="p-3.5 text-emerald-600 font-semibold">Clean numerical values ready for formulas</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-slate-900">Mathematical Verification</td>
                <td className="p-3.5 text-rose-600">Manual ledger checks required</td>
                <td className="p-3.5 text-emerald-600 font-semibold">Automated double-entry balance check</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Step by Step Workflow */}
      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-6">
        <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 text-center">
          How to Convert Statement PDFs to Excel in 3 Steps
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-emerald-600 text-sm">Step 1: Upload PDF</span>
            <p>Select or drag your bank statement PDF into the converter. Password-protected files are supported.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-emerald-600 text-sm">Step 2: AI Table Extraction</span>
            <p>Our layout engine identifies rows, reconciles starting/ending balances, and prepares the spreadsheet.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-emerald-600 text-sm">Step 3: Download XLSX</span>
            <p>Click "Export Excel" to save your clean, formula-ready workbook directly to your computer.</p>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-6 space-y-2">
        <div className="flex items-center space-x-2 text-emerald-900 font-semibold text-sm">
          <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
          <h2>Confidential Financial Data Handling</h2>
        </div>
        <p className="text-xs text-slate-700 leading-relaxed">
          Your statement data is processed exclusively for the purpose of generating your Excel document. All processing is transient and memory-isolated, with end-to-end encryption. No financial data is permanently logged or sold.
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
        <h2 className="text-2xl font-display font-bold">Start Converting Statement PDFs to Excel</h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-lg mx-auto">
          Fast, private, and precise. Get your transaction tables in Excel in seconds.
        </p>
        <button
          onClick={() => {
            setView('converter');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition cursor-pointer"
        >
          Open Excel Converter
        </button>
      </section>

      {/* Internal Links */}
      <SeoInternalLinks currentView="pdf-bank-statement-to-excel" setView={setView} />

    </div>
  );
}
