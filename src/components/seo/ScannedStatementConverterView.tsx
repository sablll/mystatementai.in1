/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  ScanLine, 
  ArrowRight, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  Image as ImageIcon, 
  Zap, 
  Camera,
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

export default function ScannedStatementConverterView({ setView }: ViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    updateSeoMetadata({
      title: 'Scanned Bank Statement OCR Converter | Image to Excel - StatementAI',
      description: 'Digitize scanned bank statements, paper receipts, and camera photos into Excel or CSV spreadsheets using advanced financial OCR and AI table recognition.',
      canonicalPath: '/scanned-statement-converter',
      keywords: 'scanned statement converter, OCR bank statement converter, image to spreadsheet, scanned PDF to Excel, OCR bank statement parser',
      structuredData: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            'name': 'StatementAI Scanned Statement OCR Converter',
            'applicationCategory': 'FinanceApplication',
            'operatingSystem': 'All',
            'description': 'AI and OCR engine that extracts structured transaction tables from scanned paper statements and smartphone photos.',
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
                'name': 'How does OCR extract tables from scanned bank statements?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'StatementAI uses computer vision to preprocess images (deskewing, contrast enhancement, noise removal) and neural character recognition to isolate tabular rows, distinguishing numbers, dates, and text descriptions.'
                }
              },
              {
                '@type': 'Question',
                'name': 'Does it work with low-resolution or smartphone photos of statements?',
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': 'Yes. The OCR model is trained on diverse document variations, including smartphone camera angles, shadows, and low-contrast photocopies.'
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
      q: 'Can StatementAI convert poorly scanned or crooked statement pages?',
      a: 'Yes. Our automated preprocessing pipeline detects the rotation angle, corrects skew, enhances contrast between text and background, and restores degraded character glyphs before feeding the document to the table extraction model.'
    },
    {
      q: 'What image formats are supported?',
      a: 'You can upload scanned multi-page PDF documents, high-resolution JPG/JPEG, PNG, or TIFF files. The converter handles images up to 50MB per file.'
    },
    {
      q: 'How does it prevent OCR misreadings of digits (e.g., mistaking 8 for 0 or 1 for 7)?',
      a: 'Unlike generic OCR tools, StatementAI employs mathematical double-entry reconciliation. The engine cross-checks line item amounts against the starting and ending balances. If an arithmetic inconsistency is detected, it highlights the line for immediate verification.'
    }
  ];

  return (
    <div id="scanned-statement-converter-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      
      {/* Hero */}
      <header className="text-center max-w-3xl mx-auto space-y-6 pt-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/60 text-amber-800 text-xs font-semibold">
          <ScanLine className="h-4 w-4" />
          <span>Advanced Financial OCR Engine</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Scanned Bank Statement OCR Converter
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Digitize paper statements, photocopies, and smartphone photos into editable Excel or CSV spreadsheets with AI-powered layout detection.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              setView('converter');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold shadow-lg shadow-amber-600/20 transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Scan Statement Now</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              setView('faq');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition cursor-pointer"
          >
            Explore OCR FAQ
          </button>
        </div>
      </header>

      {/* Highlights */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl font-display font-bold text-slate-900">
            Intelligent OCR Built for Financial Tables
          </h2>
          <p className="text-sm text-slate-500">
            Overcoming the common flaws of generic document scanners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-amber-50 text-amber-700 rounded-xl w-fit">
              <Camera className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Deskew & Contrast Boost</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Auto-corrects camera angles, shadows, and low-contrast printouts before character recognition begins.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit">
              <ScanLine className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Table Grid Detection</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Isolates column boundaries and multi-line narrations without misplacing decimal points.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-base text-slate-900">Double-Entry Auditing</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Validates that recognized numbers sum up accurately to the printed opening and closing balances.
            </p>
          </div>
        </div>
      </section>

      {/* How to use */}
      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-6">
        <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 text-center">
          How to Convert Scanned Statements to Spreadsheets
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-amber-700 text-sm">Step 1: Upload Scan</span>
            <p>Upload your scanned PDF, photo, or screenshot of a bank or credit card statement.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-amber-700 text-sm">Step 2: OCR & Layout Analysis</span>
            <p>Our vision model detects text lines, aligns columns, and performs arithmetic balance verification.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-mono font-bold text-amber-700 text-sm">Step 3: Download Excel/CSV</span>
            <p>Download your structured spreadsheet file ready for Excel, Google Sheets, or QuickBooks.</p>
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
        <h2 className="text-2xl font-display font-bold">Digitize Scanned Bank Statements in Seconds</h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-lg mx-auto">
          Convert scans and photos into clean, editable spreadsheets with high precision.
        </p>
        <button
          onClick={() => {
            setView('converter');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-8 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold transition cursor-pointer"
        >
          Open Scanned OCR Converter
        </button>
      </section>

      {/* Internal Links */}
      <SeoInternalLinks currentView="scanned-statement-converter" setView={setView} />

    </div>
  );
}
