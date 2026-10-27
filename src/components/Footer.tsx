/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { FileSpreadsheet, Shield, Mail, Heart, Sparkles } from 'lucide-react';
import { ActiveView } from '../types';

interface FooterProps {
  setView: (view: ActiveView) => void;
}

export default function Footer({ setView }: FooterProps) {
  const handleLinkClick = (view: ActiveView) => {
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="app-footer" className="bg-slate-900 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4 pr-0 lg:pr-6">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 text-white p-1.5 rounded-md flex items-center justify-center">
                <FileSpreadsheet className="h-5 w-5" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-white">
                Statement<span className="text-blue-500">AI</span>
              </span>
              <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 text-[10px] font-semibold px-2 py-0.5 rounded-full font-mono">
                v2.0
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Convert PDF, scanned, and password-protected bank statements into structured Excel, CSV, or JSON spreadsheets in seconds. Built for accountants, bookkeepers, and businesses worldwide.
            </p>
            <div className="flex items-center space-x-2 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-900/50 px-2.5 py-1 rounded-md w-fit">
              <Shield className="h-3.5 w-3.5" />
              <span>SOC2 Architecture & AES-256 TLS Encryption</span>
            </div>
          </div>

          {/* Conversion Formats Col */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm tracking-wider uppercase mb-4">
              Conversion Tools
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => handleLinkClick('bank-statement-converter')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  AI Bank Statement Converter
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('pdf-bank-statement-to-excel')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  PDF Statement to Excel
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('bank-statement-to-excel')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Bank Statement to Excel
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('bank-statement-to-csv')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Bank Statement to CSV
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('bank-statement-to-json')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Bank Statement to JSON
                </button>
              </li>
            </ul>
          </div>

          {/* Specialized Parsers Col */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm tracking-wider uppercase mb-4">
              Specialized OCR
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => handleLinkClick('scanned-statement-converter')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Scanned Statement OCR
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('password-protected-statement-converter')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Password-Protected PDF
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('financial-statement-converter')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Financial Statement Parser
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('converter')}
                  className="hover:text-white transition-colors cursor-pointer text-left flex items-center space-x-1"
                >
                  <span>Interactive Converter</span>
                  <span className="bg-blue-600/40 text-blue-300 text-[9px] font-mono px-1 py-0.2 rounded font-bold">App</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Resources & Legal Col */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm tracking-wider uppercase mb-4">
              Resources & Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => handleLinkClick('blog')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Insights & Tutorials
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('faq')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('about')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  About StatementAI
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('contact')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Contact Support
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('privacy')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('terms')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <div className="flex items-center space-x-2">
            <p>© 2026 StatementAI Inc. All rights reserved.</p>
            <span className="text-slate-600">•</span>
            <span className="bg-slate-800 text-slate-400 border border-slate-700/60 text-[10px] font-medium px-2 py-0.5 rounded font-mono">
              Version 2.0
            </span>
          </div>
          <div className="flex items-center space-x-1 mt-4 sm:mt-0">
            <span>Built with precision for accurate financial bookkeeping and reconciliation.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
