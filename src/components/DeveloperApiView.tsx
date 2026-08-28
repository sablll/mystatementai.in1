/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Code, Shield, Zap, Database, Server, CheckCircle, 
  ArrowRight, Layers, FileSpreadsheet, Lock
} from 'lucide-react';
import { ActiveView } from '../types';

interface DeveloperApiViewProps {
  setView?: (view: ActiveView) => void;
}

export default function DeveloperApiView({ setView }: DeveloperApiViewProps) {
  return (
    <div id="developer-api-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase font-mono tracking-widest text-blue-600 font-bold bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          Enterprise Integration Gateway
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 tracking-tight">
          Financial Document Extraction API
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Incorporate bank statement parsing, automated transaction reconciliation, and ledger-ready exports directly into your accounting systems, ERPs, and custom software pipelines.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Zap className="h-5 w-5" />
          </div>
          <h2 className="font-display font-bold text-slate-900 text-lg">High-Speed Document Parsing</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Process complex multi-page PDF, scanned, and digital bank statements in seconds with automated optical character recognition and multi-column tabular extraction.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Shield className="h-5 w-5" />
          </div>
          <h2 className="font-display font-bold text-slate-900 text-lg">Enterprise Security & Compliance</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            End-to-end TLS encryption with zero retention of unencrypted document payloads. Designed to adhere to strict institutional data protection requirements.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
            <Database className="h-5 w-5" />
          </div>
          <h2 className="font-display font-bold text-slate-900 text-lg">Universal Format Compatibility</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Standardized structured output mapped to double-entry accounting specifications, compatible with QuickBooks, Xero, Sage, NetSuite, and custom relational schemas.
          </p>
        </div>
      </div>

      {/* Integration Capabilities & Workflows */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-8 md:p-10 shadow-xs">
        <div className="max-w-3xl space-y-6">
          <div className="flex items-center space-x-2 text-blue-600 font-bold text-xs uppercase font-mono tracking-wider">
            <Server className="h-4 w-4" />
            <span>Architecture & Capabilities</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Engineered for High-Volume Accounting Workflows
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Our extraction engine standardizes dates, currency symbols, debit/credit categorizations, running balances, and bank metadata into pristine structured formats.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-xs text-slate-900">Multi-Currency & Regional Formats</p>
                <p className="text-xs text-slate-500 mt-0.5">Automated detection for international number grouping and localized date conventions.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-xs text-slate-900">Balance Integrity Verification</p>
                <p className="text-xs text-slate-500 mt-0.5">Automated mathematical reconciliation verifying starting and ending ledger balances.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-xs text-slate-900">Batch Processing Pipelines</p>
                <p className="text-xs text-slate-500 mt-0.5">Asynchronous queue processing designed for multi-account month-end closing cycles.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-xs text-slate-900">Custom Accounting Mapping</p>
                <p className="text-xs text-slate-500 mt-0.5">Direct mapping into standard chart of accounts, transaction descriptions, and tags.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enterprise CTA Card */}
      <div className="bg-slate-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <div className="flex items-center space-x-2 text-xs font-mono text-blue-400 font-semibold uppercase tracking-wider">
            <Lock className="h-4 w-4" />
            <span>Enterprise Integration Access</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-white">
            Ready to integrate automated financial parsing?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Enterprise integrations and custom dedicated instance deployments are provisioned directly with our engineering team for authorized corporate accounts.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <button
            onClick={() => {
              if (setView) {
                setView('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-6 py-3.5 rounded-xl cursor-pointer transition shadow-md flex items-center justify-center space-x-2"
          >
            <span>Contact Enterprise Sales</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
