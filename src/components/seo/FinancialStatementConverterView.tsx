/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  Layers, 
  ArrowRight, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  CreditCard, 
  Zap, 
  FileSpreadsheet,
  Lock,
  Building2,
  Sparkles
} from 'lucide-react';
import { ActiveView } from '../../types';
import { updateSeoMetadata } from '../../utils/seo';
import SeoInternalLinks from './SeoInternalLinks';

interface ViewProps {
  setView: (view: ActiveView) => void;
}

export default function FinancialStatementConverterView({ setView }: ViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    updateSeoMetadata({
      title: 'Financial Statement Converter | Credit Cards & Ledgers to Excel - StatementAI',
      description: 'Convert bank statements, corporate credit card bills, merchant settlement ledgers, and loan statements into Excel, CSV, or JSON spreadsheets with AI precision.',
      canonicalPath: '/financial-statement-converter',
      keywords: 'financial statement converter, credit card statement converter, merchant statement to Excel, accounting statement parser, financial PDF to spreadsheet',
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            'name': 'StatementAI Financial Statement Converter',
            'applicationCategory': 'FinanceApplication',
            'operatingSystem': 'All',
            'description': 'Universal financial document converter for bank accounts, corporate credit cards, merchant reports, and general ledger statements.',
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
                'name': 'Can this convert credit card statements in addition to bank accounts?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Yes. StatementAI handles corporate and personal credit card statements, extracting payment credits, card purchases, interest charges, reward fees, and closing balances into structured Excel and CSV files.'
                }
              },
              {
                '@type': 'Question',
                'name': 'Does it support merchant processor statements (e.g., payment gateways)?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Yes. StatementAI converts merchant settlement summaries, gross transaction ledgers, processing fees, and chargeback logs into clean spreadsheet columns.'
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
      q: 'What types of financial statements can be converted?',
      a: 'StatementAI supports checking statements, savings statements, business credit cards, line-of-credit ledgers, merchant processing reports, investment holding summaries, and loan payment schedules.'
    },
    {
      q: 'How does it handle statements with multiple foreign currencies or fees?',
      a: 'The engine identifies both local and foreign currencies, fees, exchange rates, and net settled amounts, placing each transaction in clean, separate numeric columns.'
    },
    {
      q: 'Can accounting firms use this to process client financial records?',
      a: 'Yes. CPAs, bookkeepers, and accounting firms use StatementAI to convert diverse client statements into standardized spreadsheets for fast ledger entry into QuickBooks, Xero, or ERPs.'
    }
  ];

  return (
    <div id="financial-statement-converter-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      
      {/* Hero */}
      <header className="text-center max-w-3xl mx-auto space-y-6 pt-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/60 text-indigo-700 text-xs font-semibold">
          <Layers className="h-4 w-4" />
          <span>Universal Financial Document Parser</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Financial Statement Converter to Excel & CSV
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Convert bank ledgers, corporate credit cards, merchant reports, and loan statements into organized spreadsheets with automated balance reconciliation.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              setView('converter');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Convert Financial Document</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              setView('faq');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition cursor-pointer"
          >
            Explore Capabilities
          </button>
        </div>
      </header>

      {/* Feature Grid */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl font-display font-bold text-slate-900">
            Versatile Support for All Financial Statement Formats
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl w-fit">
              <CreditCard className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Credit Card Statements</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Extract itemized cardholder purchases, payment credits, cash advances, and finance charges into cleanly categorized rows.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit">
              <Building2 className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Merchant Settlements</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Parse merchant account statements, gross sales batch summaries, processing fees, and chargeback records.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Audit-Grade Validation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Mathematically audits total debits and credits against printed summary totals, preventing skipped rows.
            </p>
          </div>
        </div>
      </section>

      {/* How to use */}
      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-6">
        <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 text-center">
          How to Convert Financial Statements
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-indigo-600 text-sm">Step 1: Upload Document</span>
            <p>Upload your PDF or scanned statement from any bank, card issuer, or merchant provider.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-indigo-600 text-sm">Step 2: AI Table Structuring</span>
            <p>The parser organizes transaction rows, categorizes expense line items, and reconciles balances.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-indigo-600 text-sm">Step 3: Download Spreadsheet</span>
            <p>Export your verified financial data into Excel (.xlsx), CSV, or JSON format instantly.</p>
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

      {/* CTA */}
      <section className="rounded-3xl bg-slate-900 text-white p-8 text-center space-y-4">
        <h2 className="text-2xl font-display font-bold">Convert Any Financial Statement in Seconds</h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-lg mx-auto">
          Start converting your corporate cards, ledgers, and accounts into spreadsheets today.
        </p>
        <button
          onClick={() => {
            setView('converter');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition cursor-pointer"
        >
          Open Financial Converter
        </button>
      </section>

      {/* Internal Links */}
      <SeoInternalLinks currentView="financial-statement-converter" setView={setView} />

    </div>
  );
}
