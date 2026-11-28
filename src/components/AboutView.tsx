/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Award, Lock, EyeOff, Scale, Server } from 'lucide-react';
import { ActiveView } from '../types';

interface AboutViewProps {
  setView: (view: ActiveView) => void;
}

export default function AboutView({ setView }: AboutViewProps) {
  return (
    <div id="about-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      
      {/* 1. Header Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">Our Mission</span>
        <h1 className="font-display font-bold text-4xl text-slate-900 tracking-tight leading-tight">
          Unlocking Financial Silos With Intelligently Structured Data
        </h1>
        <p className="text-slate-600 text-lg leading-relaxed font-normal">
          StatementAI was built to solve a simple, tedious problem: hours spent copy-pasting transactions from messy bank statement PDFs into spreadsheets, one row at a time.
        </p>
      </div>

      {/* 2. Visual Value Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            title: "Layout-Aware Parsing",
            desc: "The AI reads statement tables row by row — dates, descriptions, debits, credits, and balances — instead of treating the PDF as plain text.",
            icon: ShieldCheck,
            color: "text-blue-600 bg-blue-50"
          },
          {
            title: "Processed In Memory",
            desc: "Your statement is processed to extract its transactions into a spreadsheet. Passwords you enter are used only to unlock your file for conversion.",
            icon: EyeOff,
            color: "text-purple-600 bg-purple-50"
          },
          {
            title: "No Manual Typing",
            desc: "Convert multi-page statements without typing transactions by hand. Always check the result against your statement before filing.",
            icon: Server,
            color: "text-amber-600 bg-amber-50"
          },
          {
            title: "Open Financial Standards",
            desc: "Our outputs are standardized to flow natively into QuickBooks, Xero, Wave, or any custom ledger database.",
            icon: Scale,
            color: "text-emerald-600 bg-emerald-50"
          }
        ].map((item, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4 hover:shadow-md transition">
            <div className={`p-3 rounded-xl w-fit ${item.color}`}>
              <item.icon className="h-6 w-6" />
            </div>
            <h3 className="font-display font-semibold text-lg text-slate-900">{item.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* 3. Deep-Dive Security Architecture Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-1.5 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full text-xs font-semibold text-blue-400">
              <Lock className="h-3.5 w-3.5" />
              <span>How Your File Is Handled</span>
            </div>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              Your statement is processed only to extract its transactions
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Bank statements contain confidential information, so here is exactly what happens to your file when you convert it — no fine print.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium">
              <div className="flex items-center space-x-2.5">
                <span className="p-1 bg-blue-600/20 text-blue-400 rounded">✓</span>
                <span>Encrypted HTTPS (TLS) transfer</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <span className="p-1 bg-blue-600/20 text-blue-400 rounded">✓</span>
                <span>Processed in memory for conversion</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <span className="p-1 bg-blue-600/20 text-blue-400 rounded">✓</span>
                <span>Passwords used only to unlock your file</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <span className="p-1 bg-blue-600/20 text-blue-400 rounded">✓</span>
                <span>Always check totals before you file</span>
              </div>
            </div>
          </div>

          {/* What You Get */}
          <div className="lg:col-span-5 bg-slate-800/60 rounded-2xl border border-slate-800 p-6 md:p-8 space-y-6">
            <h4 className="font-display font-semibold text-sm tracking-wider uppercase text-slate-400">What You Get</h4>

            <div className="space-y-4">
              <div className="flex items-center space-x-4 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <Award className="h-8 w-8 text-blue-400 shrink-0" />
                <div>
                  <h5 className="font-semibold text-sm text-white">Excel, CSV, or JSON output</h5>
                  <p className="text-xs text-slate-500">One row per transaction, ready to sort, filter, and import</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <ShieldCheck className="h-8 w-8 text-emerald-400 shrink-0" />
                <div>
                  <h5 className="font-semibold text-sm text-white">Scanned & password-protected PDFs</h5>
                  <p className="text-xs text-slate-500">Upload digital, scanned, or locked statement files</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                id="about-contact-btn"
                onClick={() => setView('contact')}
                className="text-xs text-blue-400 hover:text-white font-bold transition flex items-center justify-center space-x-1 mx-auto cursor-pointer"
              >
                <span>Questions about your statement format?</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. How It Works */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">How It Works</span>
          <h2 className="font-display font-bold text-2xl md:text-3xl text-slate-900 tracking-tight">
            From PDF Statement To Spreadsheet In Three Steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "Step 1",
              title: "Upload Your Statement PDF",
              desc: "Download the statement from your bank's net banking or app, or use a scanned copy. Password-protected PDFs are supported — enter the password when prompted."
            },
            {
              step: "Step 2",
              title: "AI Extracts The Transactions",
              desc: "Layout-aware AI reads the statement table and pulls out dates, descriptions, debits, credits, and running balances into clean rows."
            },
            {
              step: "Step 3",
              title: "Check And Download",
              desc: "Review the preview, compare the totals against your statement, then download as Excel (.xlsx), CSV, or JSON for your accounting tools."
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs space-y-3">
              <p className="text-xs text-blue-600 font-semibold uppercase font-mono tracking-wider">{item.step}</p>
              <h4 className="font-display font-semibold text-base text-slate-900">{item.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Final Banner */}
      <div className="bg-blue-50/50 rounded-2xl p-8 border border-blue-100/50 text-center space-y-4 max-w-4xl mx-auto">
        <h3 className="font-display font-bold text-xl text-slate-900">Have a question about your statement format?</h3>
        <p className="text-sm text-slate-600 max-w-2xl mx-auto">
          If your bank's statement layout converts oddly, or you need a specific column order for your accounting software, tell us — we read every message.
        </p>
        <button
          id="about-final-contact-btn"
          onClick={() => setView('contact')}
          className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-5 py-2.5 rounded-lg shadow-sm cursor-pointer transition"
        >
          Contact Us
        </button>
      </div>

    </div>
  );
}
