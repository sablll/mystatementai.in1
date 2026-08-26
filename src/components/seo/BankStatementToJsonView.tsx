/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  FileCode, 
  ArrowRight, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  Code2, 
  Zap, 
  Database,
  Lock,
  Layers,
  Terminal
} from 'lucide-react';
import { ActiveView } from '../../types';
import { updateSeoMetadata } from '../../utils/seo';
import SeoInternalLinks from './SeoInternalLinks';

interface ViewProps {
  setView: (view: ActiveView) => void;
}

export default function BankStatementToJsonView({ setView }: ViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    updateSeoMetadata({
      title: 'Convert Bank Statement to JSON | Developer API & Schema - StatementAI',
      description: 'Convert PDF and scanned bank statements into structured JSON objects. Strongly typed financial data models for fintech apps, automations, and ERP pipelines.',
      canonicalPath: '/bank-statement-to-json',
      keywords: 'bank statement to JSON, statement JSON parser, extract transactions to JSON, PDF statement to JSON, financial statement JSON API',
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            'name': 'StatementAI Bank Statement to JSON Converter',
            'applicationCategory': 'DeveloperApplication',
            'operatingSystem': 'All',
            'description': 'Convert PDF bank statements into schema-validated JSON structures for fintech software, accounting bots, and custom pipelines.',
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
                'name': 'What is the structure of the generated JSON output?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'The JSON schema provides two top-level keys: a summary object containing bank metadata, account identifiers, balances, and period dates; and a transactions array where each object contains id, date, description, category, reference, deposit, withdrawal, and balance.'
                }
              },
              {
                '@type': 'Question',
                'name': 'Can I use this for automated fintech workflows and API integrations?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Yes. StatementAI supports both client-side interactive exports and direct REST API endpoints for seamless programmatic statement conversion.'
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
      q: 'Why convert bank statements to JSON instead of CSV or Excel?',
      a: 'JSON is the standard format for modern software engineering, web applications, microservices, and automated pipelines. Converting statements to structured JSON enables immediate ingestion into custom ERPs, financial analysis bots, credit decisioning algorithms, and database stores without parsing raw text strings.'
    },
    {
      q: 'Is the JSON strongly typed?',
      a: 'Yes. Numeric amounts (deposits, withdrawals, starting and ending balances) are represented as true floating-point numbers or nulls, not formatted strings. Dates follow ISO 8601 YYYY-MM-DD format.'
    },
    {
      q: 'Does it support credit card and loan statements in JSON?',
      a: 'Yes. The JSON parser generalizes across checking accounts, savings accounts, business treasury accounts, credit card statements, and loan balance statements.'
    }
  ];

  return (
    <div id="bank-statement-to-json-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      
      {/* Hero */}
      <header className="text-center max-w-3xl mx-auto space-y-6 pt-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-violet-50 border border-violet-200/60 text-violet-700 text-xs font-semibold">
          <FileCode className="h-4 w-4" />
          <span>Structured JSON Data Engine</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Convert Bank Statements to Structured JSON
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Extract statement metadata and itemized transactions into standardized, schema-validated JSON payloads for fintech applications, database ingestion, and automations.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              setView('converter');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold shadow-lg shadow-violet-600/20 transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Convert Statement to JSON</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              setView('faq');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition cursor-pointer"
          >
            Developer API & FAQ
          </button>
        </div>
      </header>

      {/* JSON Schema Preview */}
      <section className="bg-slate-950 text-slate-200 rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Terminal className="h-4 w-4 text-violet-400" />
            <span className="font-mono text-xs text-slate-300 font-semibold">Standardized Statement JSON Schema</span>
          </div>
          <span className="text-[10px] font-mono bg-violet-950/80 text-violet-300 border border-violet-800/50 px-2 py-0.5 rounded">
            application/json
          </span>
        </div>

        <pre className="text-xs font-mono text-emerald-400 overflow-x-auto leading-relaxed p-2 bg-slate-900/60 rounded-xl border border-slate-800/80">
{`{
  "summary": {
    "bankName": "Worldwide Bank Corp",
    "accountNumber": "•••• •••• 9284",
    "statementPeriod": "2026-06-01 to 2026-06-30",
    "startingBalance": 14250.32,
    "endingBalance": 28412.95,
    "totalDeposits": 22450.00,
    "totalWithdrawals": 8287.37,
    "currency": "USD",
    "transactionsCount": 48
  },
  "transactions": [
    {
      "id": "tx-1",
      "date": "2026-06-02",
      "description": "MERCHANT PAYMENT CLEARANCE",
      "category": "Revenue",
      "reference": "REF-83921",
      "deposit": 4850.00,
      "withdrawal": null,
      "balance": 19100.32
    }
  ]
}`}
        </pre>
      </section>

      {/* Feature Grid */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl font-display font-bold text-slate-900">
            Why Developers & Data Teams Use StatementAI JSON
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-violet-50 text-violet-600 rounded-xl w-fit">
              <Code2 className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Type-Safe Schema</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every field is strongly typed with null-safety for empty debits/credits and ISO 8601 formatting for date fields.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Fast Ingestion Pipeline</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Feed extracted transaction JSON directly into PostgreSQL, MongoDB, BigQuery, or custom accounting microservices.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Validated Balance Math</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              JSON payloads are validated against the bank statement's summary metrics to guarantee zero row omissions.
            </p>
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
        <h2 className="text-2xl font-display font-bold">Extract Financial JSON Payloads Now</h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-lg mx-auto">
          Convert statements into structured JSON objects in seconds.
        </p>
        <button
          onClick={() => {
            setView('converter');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-8 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold transition cursor-pointer"
        >
          Start JSON Conversion
        </button>
      </section>

      {/* Internal Links */}
      <SeoInternalLinks currentView="bank-statement-to-json" setView={setView} />

    </div>
  );
}
