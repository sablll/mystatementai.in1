/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileText, 
  Sparkles, 
  Table, 
  FileSpreadsheet, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  FileCheck,
  Zap,
  Code2,
  Download
} from 'lucide-react';
import { ActiveView } from '../../types';

interface AiProcessingPipeline3DProps {
  onStartConverting?: () => void;
}

export default function AiProcessingPipeline3D({ onStartConverting }: AiProcessingPipeline3DProps) {
  const [activeFormat, setActiveFormat] = useState<'excel' | 'csv' | 'json'>('excel');
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden py-16 bg-gradient-to-b from-white via-slate-50/50 to-white" id="ai-pipeline-3d-section">
      {/* Background ambient depth glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-1.5 bg-blue-50 border border-blue-200/60 px-3 py-1 rounded-full text-xs font-semibold text-blue-700">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            <span>Automated Transformation Pipeline</span>
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-900 tracking-tight">
            From Messy Bank PDFs to Reconciled Spreadsheets
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            See how StatementAI eliminates hours of manual data entry by extracting, categorizing, and auditing transactions in seconds.
          </p>
        </div>

        {/* 3D 4-Stage Connected Workflow Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000">
          
          {/* STAGE 1: Source Document */}
          <div 
            onMouseEnter={() => setHoveredStage(1)}
            onMouseLeave={() => setHoveredStage(null)}
            className={`relative bg-white rounded-2xl p-5 border border-slate-200 shadow-sm transition-all duration-300 transform-style-3d ${
              hoveredStage === 1 ? '-translate-y-2 shadow-xl border-blue-300' : 'hover:-translate-y-1 hover:shadow-md'
            }`}
            style={{
              transform: hoveredStage === 1 ? 'rotateY(4deg) translateZ(12px)' : 'none'
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                STEP 01
              </span>
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <FileText className="h-4 w-4" />
              </div>
            </div>

            <h3 className="font-display font-bold text-base text-slate-900 mb-1">
              Raw Bank Statement
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              PDFs, scanned photos, multi-page statements, password-protected files.
            </p>

            {/* Visual Document Card Simulation */}
            <div className="bg-slate-50 rounded-xl p-3 border border-dashed border-slate-200 space-y-2">
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>statement_2026.pdf</span>
                <span>4 Pages</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-2 bg-slate-200 rounded w-3/4 animate-pulse"></div>
                <div className="h-2 bg-slate-200 rounded w-5/6"></div>
                <div className="h-2 bg-slate-200 rounded w-2/3"></div>
              </div>
              <div className="text-[10px] font-mono text-amber-700 bg-amber-50 p-1.5 rounded border border-amber-200/60 flex items-center justify-between">
                <span>Multi-column layout</span>
                <span className="font-bold">Raw PDF</span>
              </div>
            </div>

            {/* Connecting arrow indicator for desktop */}
            <div className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-20">
              <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>

          {/* STAGE 2: 3D AI Layout OCR & Extraction */}
          <div 
            onMouseEnter={() => setHoveredStage(2)}
            onMouseLeave={() => setHoveredStage(null)}
            className={`relative bg-white rounded-2xl p-5 border border-slate-200 shadow-sm transition-all duration-300 transform-style-3d ${
              hoveredStage === 2 ? '-translate-y-2 shadow-xl border-blue-400 ring-2 ring-blue-400/20' : 'hover:-translate-y-1 hover:shadow-md'
            }`}
            style={{
              transform: hoveredStage === 2 ? 'rotateY(2deg) translateZ(16px)' : 'none'
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded">
                STEP 02
              </span>
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Sparkles className="h-4 w-4" />
              </div>
            </div>

            <h3 className="font-display font-bold text-base text-slate-900 mb-1">
              AI Layout Neural Parser
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Isolates debit/credit columns, dates, descriptions, checks, and balance rows.
            </p>

            {/* AI Extraction Micro-Card */}
            <div className="bg-blue-50/60 rounded-xl p-3 border border-blue-100 space-y-2 relative overflow-hidden">
              <div className="absolute inset-x-0 h-0.5 bg-blue-500 pointer-events-none animate-scan-beam" />
              <div className="grid grid-cols-2 gap-1.5 text-[9px] font-mono">
                <div className="bg-white p-1.5 rounded border border-blue-100 text-slate-600">
                  <span className="text-blue-600 font-bold block">Date Pattern:</span>
                  ISO 8601 YYYY-MM-DD
                </div>
                <div className="bg-white p-1.5 rounded border border-blue-100 text-slate-600">
                  <span className="text-blue-600 font-bold block">Amounts:</span>
                  Debit / Credit Split
                </div>
              </div>
              <div className="text-[10px] font-mono text-emerald-700 bg-emerald-50 p-1.5 rounded border border-emerald-200/60 flex items-center justify-between">
                <span>Layout-Aware OCR</span>
                <span className="font-bold">Active</span>
              </div>
            </div>

            <div className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-20">
              <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>

          {/* STAGE 3: Mathematical Ledger Reconciliation */}
          <div 
            onMouseEnter={() => setHoveredStage(3)}
            onMouseLeave={() => setHoveredStage(null)}
            className={`relative bg-white rounded-2xl p-5 border border-slate-200 shadow-sm transition-all duration-300 transform-style-3d ${
              hoveredStage === 3 ? '-translate-y-2 shadow-xl border-purple-300' : 'hover:-translate-y-1 hover:shadow-md'
            }`}
            style={{
              transform: hoveredStage === 3 ? 'rotateY(-2deg) translateZ(16px)' : 'none'
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono font-bold bg-purple-50 text-purple-700 px-2 py-0.5 rounded">
                STEP 03
              </span>
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                <FileCheck className="h-4 w-4" />
              </div>
            </div>

            <h3 className="font-display font-bold text-base text-slate-900 mb-1">
              Audit & Reconciliation
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Double-entry math verifies Starting + Deposits - Withdrawals = Ending Balance.
            </p>

            {/* Reconciliation Micro-Card */}
            <div className="bg-purple-50/50 rounded-xl p-3 border border-purple-100 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono text-purple-900">
                <span>Deposit Sum:</span>
                <span className="font-bold text-emerald-600">+$18,920.50</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-purple-900">
                <span>Withdrawals:</span>
                <span className="font-bold text-rose-600">-$4,528.40</span>
              </div>
              <div className="text-[10px] font-mono text-emerald-800 bg-white p-1.5 rounded border border-emerald-200 flex items-center justify-between">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                  <span>Ledger Matched</span>
                </span>
                <span className="font-bold">0.00 Diff</span>
              </div>
            </div>

            <div className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-20">
              <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>

          {/* STAGE 4: Multi-Format 3D Download Hub */}
          <div 
            onMouseEnter={() => setHoveredStage(4)}
            onMouseLeave={() => setHoveredStage(null)}
            className={`relative bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-xl transition-all duration-300 transform-style-3d ${
              hoveredStage === 4 ? '-translate-y-2 shadow-2xl border-blue-400 ring-2 ring-blue-500/30' : 'hover:-translate-y-1'
            }`}
            style={{
              transform: hoveredStage === 4 ? 'rotateY(-4deg) translateZ(20px)' : 'none'
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono font-bold bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded border border-blue-500/30">
                STEP 04
              </span>
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <FileSpreadsheet className="h-4 w-4" />
              </div>
            </div>

            <h3 className="font-display font-bold text-base text-white mb-1">
              Standardized Export
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Download structured spreadsheets ready for QuickBooks, Xero, Sage, or APIs.
            </p>

            {/* Interactive Format Switcher */}
            <div className="bg-slate-800/80 rounded-xl p-2.5 border border-slate-700 space-y-2">
              <div className="flex rounded-lg bg-slate-900 p-1 gap-1">
                {(['excel', 'csv', 'json'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => setActiveFormat(fmt)}
                    className={`flex-1 text-[10px] font-mono uppercase font-bold py-1 rounded transition cursor-pointer ${
                      activeFormat === fmt 
                        ? 'bg-blue-600 text-white shadow-xs' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>

              <div className="text-[10px] font-mono text-slate-300 p-1.5 bg-slate-900/60 rounded">
                {activeFormat === 'excel' && 'output_transactions.xlsx (Formulas & Totals)'}
                {activeFormat === 'csv' && 'universal_accounting_import.csv (UTF-8)'}
                {activeFormat === 'json' && '{ "account": "•••• 8492", "records": [...] }'}
              </div>
            </div>

            {onStartConverting && (
              <button
                onClick={onStartConverting}
                className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2 rounded-lg transition flex items-center justify-center space-x-1.5 cursor-pointer shadow-md shadow-blue-500/20"
              >
                <span>Try Converter</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
