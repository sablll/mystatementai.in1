/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ActiveView } from '../../types';
import { 
  FileSpreadsheet, 
  FileText, 
  FileCode, 
  ScanLine, 
  Lock, 
  Layers, 
  ArrowRight,
  Sparkles,
  BookOpen
} from 'lucide-react';

interface SeoInternalLinksProps {
  currentView: ActiveView;
  setView: (view: ActiveView) => void;
}

interface LinkItem {
  view: ActiveView;
  title: string;
  badge: string;
  description: string;
  icon: React.ElementType;
}

export const SEO_LANDING_PAGES: LinkItem[] = [
  {
    view: 'bank-statement-converter',
    title: 'AI Bank Statement Converter',
    badge: 'Intelligent Engine',
    description: 'Convert any PDF, digital, or scanned statement into structured Excel and CSV records.',
    icon: Sparkles
  },
  {
    view: 'pdf-bank-statement-to-excel',
    title: 'PDF Bank Statement to Excel',
    badge: 'XLSX / XLS',
    description: 'Turn multi-page PDF statements into organized Excel spreadsheets with formulas.',
    icon: FileSpreadsheet
  },
  {
    view: 'bank-statement-to-excel',
    title: 'Bank Statement to Excel',
    badge: 'Direct Export',
    description: 'Extract transaction tables into native Excel workbooks ready for analysis.',
    icon: FileSpreadsheet
  },
  {
    view: 'bank-statement-to-csv',
    title: 'Bank Statement to CSV',
    badge: 'QuickBooks & Xero',
    description: 'Export transaction rows into standard comma-separated values for ledger import.',
    icon: FileText
  },
  {
    view: 'bank-statement-to-json',
    title: 'Bank Statement to JSON',
    badge: 'REST & API',
    description: 'Generate clean, schema-validated JSON objects for developers and automation.',
    icon: FileCode
  },
  {
    view: 'scanned-statement-converter',
    title: 'Scanned Statement Converter',
    badge: 'Advanced OCR',
    description: 'Digitize photographed, photocopied, and paper bank statements with OCR.',
    icon: ScanLine
  },
  {
    view: 'password-protected-statement-converter',
    title: 'Password Protected PDF Converter',
    badge: 'Local Decryption',
    description: 'Unlock and convert encrypted statement PDFs securely in your browser.',
    icon: Lock
  },
  {
    view: 'financial-statement-converter',
    title: 'Financial Statement Converter',
    badge: 'Ledger & Credit',
    description: 'Parse credit card bills, merchant accounts, and balance summaries universally.',
    icon: Layers
  }
];

export default function SeoInternalLinks({ currentView, setView }: SeoInternalLinksProps) {
  const otherPages = SEO_LANDING_PAGES.filter(p => p.view !== currentView);

  const handleNavigate = (view: ActiveView) => {
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 border border-slate-800 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-mono font-bold text-blue-400 uppercase tracking-widest">
          Worldwide Conversion Solutions
        </span>
        <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-white">
          Explore Other Financial Conversion Formats
        </h2>
        <p className="text-slate-400 text-sm leading-relaxed">
          Need a different format or document type? StatementAI provides specialized extraction tools for every accounting workflow.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {otherPages.map((page) => {
          const Icon = page.icon;
          return (
            <button
              key={page.view}
              onClick={() => handleNavigate(page.view)}
              className="group text-left p-5 rounded-2xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 hover:border-blue-500/50 transition-all duration-200 cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded-full bg-slate-700/80 text-slate-300">
                    {page.badge}
                  </span>
                </div>
                <h3 className="font-semibold text-sm text-white group-hover:text-blue-300 transition-colors">
                  {page.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {page.description}
                </p>
              </div>

              <div className="pt-4 mt-2 flex items-center text-xs font-semibold text-blue-400 group-hover:text-blue-300 space-x-1">
                <span>Convert format</span>
                <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Educational Guides Link Banner */}
      <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div className="flex items-center space-x-2">
          <BookOpen className="h-4 w-4 text-blue-400 shrink-0" />
          <span>Looking for step-by-step tutorials and reconciliation guides?</span>
        </div>
        <button
          onClick={() => handleNavigate('blog')}
          className="text-blue-400 hover:text-blue-300 font-semibold flex items-center space-x-1 cursor-pointer transition-colors"
        >
          <span>Read Educational Guides</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
