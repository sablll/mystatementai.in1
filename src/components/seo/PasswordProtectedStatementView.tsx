/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  Lock, 
  ArrowRight, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  KeyRound, 
  Zap, 
  EyeOff,
  Layers,
  FileSpreadsheet,
  Sparkles
} from 'lucide-react';
import { ActiveView } from '../../types';
import { updateSeoMetadata } from '../../utils/seo';
import SeoInternalLinks from './SeoInternalLinks';

interface ViewProps {
  setView: (view: ActiveView) => void;
}

export default function PasswordProtectedStatementView({ setView }: ViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    updateSeoMetadata({
      title: 'Password-Protected PDF Bank Statement Converter | Secure - StatementAI',
      description: 'Convert password-protected and encrypted PDF bank statements to Excel, CSV, or JSON. Secure client-side password unlocking with zero credential exposure.',
      canonicalPath: '/password-protected-statement-converter',
      keywords: 'password protected PDF statement converter, encrypted bank statement converter, unlock PDF bank statement to Excel, decrypt statement PDF, password protected bank statement to CSV',
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            'name': 'StatementAI Encrypted Statement Converter',
            'applicationCategory': 'FinanceApplication',
            'operatingSystem': 'All',
            'description': 'Secure converter for password-protected PDF bank statements that handles client-side password decryption before Excel/CSV table extraction.',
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
                'name': 'How does StatementAI handle password-protected PDF statements?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'When an encrypted PDF statement is uploaded, you are prompted for the document password. Decryption is performed entirely client-side inside your browser via PDF.js, ensuring your password is never transmitted across the network or stored.'
                }
              },
              {
                '@type': 'Question',
                'name': 'Is it safe to type my bank statement password?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Yes. Because decryption occurs locally in your browser memory before any text is parsed, the password never touches external servers or persistent logs.'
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
      q: 'Why do banks password-protect monthly statement PDFs?',
      a: 'Many banks protect statements with standard PDF encryption to safeguard sensitive personal data sent via email. Typically, the password is your date of birth, postal code, or the last four digits of your account or PAN number.'
    },
    {
      q: 'Does StatementAI save or log my statement password?',
      a: 'No. The password input field is strictly processed in volatile local memory in your browser. It is discarded immediately once the file is unlocked for parsing.'
    },
    {
      q: 'Can I export the unlocked statement directly to Excel or CSV?',
      a: 'Yes. Once unlocked, the parser extracts all transaction tables, reconciles balances, and lets you download standard Excel (.xlsx), CSV, or JSON files.'
    }
  ];

  return (
    <div id="password-protected-statement-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      
      {/* Hero */}
      <header className="text-center max-w-3xl mx-auto space-y-6 pt-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/60 text-emerald-800 text-xs font-semibold">
          <KeyRound className="h-4 w-4" />
          <span>Client-Side PDF Decryption & Extraction</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Password-Protected PDF Bank Statement Converter
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Securely unlock and convert encrypted bank statements to Excel, CSV, or JSON. Local browser decryption keeps your passwords and credentials private.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              setView('converter');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Convert Encrypted PDF</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              setView('faq');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition cursor-pointer"
          >
            Security & FAQ
          </button>
        </div>
      </header>

      {/* Security Architecture */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl font-display font-bold text-slate-900">
            How Client-Side PDF Decryption Protects You
          </h2>
          <p className="text-sm text-slate-500">
            Engineered so that sensitive passwords never leave your browser window.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit">
              <EyeOff className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Zero Server Password Transmission</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              PDF.js unlocks the document directly within your browser's JavaScript environment. The password string is never sent across API endpoints.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit">
              <Lock className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Standard AES-128 / AES-256 PDF Support</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Handles both legacy 40-bit RC4 and modern AES-128 / AES-256 standard encryption algorithms used by global banks.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-violet-50 text-violet-600 rounded-xl w-fit">
              <FileSpreadsheet className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Instant Spreadsheet Extraction</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Once unlocked, the parser extracts the transactions into Excel, CSV, or JSON, with deposit and withdrawal totals you can compare against your statement.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-6">
        <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 text-center">
          How to Convert a Password-Protected Statement
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-emerald-600 text-sm">Step 1: Upload Encrypted PDF</span>
            <p>Upload your statement file. If it has a password, StatementAI will display a local password unlock prompt.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-emerald-600 text-sm">Step 2: Enter Password</span>
            <p>Enter your statement password. The file unlocks client-side in memory and begins immediate tabular parsing.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-emerald-600 text-sm">Step 3: Download Spreadsheet</span>
            <p>Export your clean, unlocked transactions as an Excel spreadsheet, CSV ledger, or JSON object.</p>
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
        <h2 className="text-2xl font-display font-bold">Unlock & Convert Encrypted Statements Now</h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-lg mx-auto">
          Private, client-side decryption followed by instant Excel, CSV, or JSON export.
        </p>
        <button
          onClick={() => {
            setView('converter');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition cursor-pointer"
        >
          Open Statement Converter
        </button>
      </section>

      {/* Internal Links */}
      <SeoInternalLinks currentView="password-protected-statement-converter" setView={setView} />

    </div>
  );
}
