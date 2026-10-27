/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  TrendingUp, 
  ArrowRight, 
  Zap, 
  FileCheck, 
  Table, 
  Database, 
  RefreshCcw, 
  Lock,
  ChevronRight,
  Star,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { ActiveView } from '../types';
import { TESTIMONIALS } from '../data/mockData';
import { updateSeoMetadata } from '../utils/seo';
import SeoInternalLinks from './seo/SeoInternalLinks';
import Hero3DDocument from './3d/Hero3DDocument';
import AiProcessingPipeline3D from './3d/AiProcessingPipeline3D';
import Security3DSection from './3d/Security3DSection';
import Background3DGrid from './3d/Background3DGrid';
import Hero3DButton from './3d/Hero3DButton';

interface HomeViewProps {
  setView: (view: ActiveView) => void;
}

export default function HomeView({ setView }: HomeViewProps) {
  React.useEffect(() => {
    updateSeoMetadata({
      title: 'StatementAI | AI Bank Statement Converter to Excel, CSV & JSON',
      description: 'Convert PDF bank statements to Excel, CSV, or JSON instantly with 99.5% accuracy. Secure, private, multi-currency statement conversion for accountants and businesses worldwide.',
      canonicalPath: '/',
      keywords: 'AI bank statement converter, bank statement converter, AI bank statement, AI bank statement generator, bank statement engine, PDF to Excel bank statement, bank statement to CSV, extract transactions from PDF, online statement converter'
    });
  }, []);

  // Advertisement Settings (Temporarily disabled - set to true to restore ads)
  const ENABLE_ADS = false;
  const bannerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!ENABLE_ADS) return;
    if (!bannerRef.current) return;

    // Clear any previous failed or stale banner content
    bannerRef.current.innerHTML = '';

    const script = document.createElement('script');
    script.innerHTML = `
(function(veuch){
var d = document,
    s = d.createElement('script'),
    l = d.scripts[d.scripts.length - 1];
s.settings = veuch || {};
s.src = "//untimely-hello.com/blXzV.sddrGQlG0fY/WIcc/Eevmy9/udZOUJl_kDPxTFcDytM/z/I/xiN/jNkEtYNHziI/z/MSj-EU3bMswW";
s.async = true;
s.referrerPolicy = 'no-referrer-when-downgrade';
l.parentNode.insertBefore(s, l);
})({});
    `;
    
    bannerRef.current.appendChild(script);

    return () => {
      if (bannerRef.current) {
        bannerRef.current.innerHTML = '';
      }
    };
  }, [ENABLE_ADS]);

  // Interactive ROI Estimator States
  const [statementsCount, setStatementsCount] = useState(15);
  const [pagesCount, setPagesCount] = useState(6);
  const [hourlyRate, setHourlyRate] = useState(45);

  // ROI Calculations
  // Manual entry takes approx 15 minutes per statement page (typing transactions, double checking balances)
  const manualHours = Math.round(((statementsCount * pagesCount * 15) / 60) * 10) / 10;
  // StatementAI takes approx 10 seconds per page (0.17 minutes) + 2 minutes total review time
  const aiHours = Math.round((((statementsCount * pagesCount * 10) / 3600) + (statementsCount * 1.5)) / 60 * 10) / 10;
  const hoursSaved = Math.max(0.1, Math.round((manualHours - aiHours) * 10) / 10);
  const dollarsSaved = Math.round(hoursSaved * hourlyRate);

  return (
    <div id="home-view" className="relative space-y-20 pb-16 overflow-hidden">
      
      {/* Ambient 3D Geometric Depth Background */}
      <Background3DGrid />

      {/* 1. Hero Section with 3D Document Visual */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text and CTAs */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left relative z-10">
              <div className="inline-flex items-center space-x-1.5 bg-blue-50 border border-blue-200/60 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-700 shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                <span>Next-Generation Financial AI Parser</span>
              </div>
              
              <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-slate-950 tracking-tight leading-[1.1]">
                Convert Messy <span className="text-blue-600 underline decoration-blue-200 decoration-8 underline-offset-4">Bank Statements</span> into Clean Excel & CSV
              </h1>
              
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Stop manually typing transactions. Our layout-aware AI digitizes any PDF statement in 10 seconds with 99.5% accuracy. Secure, compliant, and ready for accounting.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Hero3DButton
                  id="hero-start-btn"
                  onClick={() => setView('converter')}
                />
                <button
                  id="hero-faq-btn"
                  onClick={() => setView('faq')}
                  className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 font-semibold px-8 py-4 rounded-xl border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-sm transition-all cursor-pointer flex items-center justify-center space-x-2"
                >
                  <span>How it works</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500">
                <span className="flex items-center space-x-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span>No credit card required</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <Lock className="h-4 w-4 text-blue-500" />
                  <span>256-bit encrypted bank security</span>
                </span>
              </div>
            </div>

            {/* Right Column: 3D Floating Bank Statement Document Card */}
            <div className="lg:col-span-5 relative z-10 flex justify-center">
              <Hero3DDocument onStartConverting={() => setView('converter')} />
            </div>

          </div>
        </div>
      </section>

      {/* HilltopAds Banner Advertisement (Temporarily Disabled) */}
      {ENABLE_ADS && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 -mb-4">
          <div className="bg-slate-50/50 rounded-2xl border border-slate-100 p-4 shadow-xs flex flex-col items-center justify-center space-y-2">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">Sponsored Ad Banner</span>
            <div ref={bannerRef} id="hilltop-ads-banner-container" className="w-full flex justify-center min-h-[90px] overflow-hidden" />
          </div>
        </div>
      )}

      {/* 2. Key Metrics Bar with 3D Depth Glass Accent */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl"></div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10 text-center">
            <div className="space-y-1">
              <p className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">5M+</p>
              <p className="text-xs md:text-sm text-slate-400 font-medium uppercase tracking-wider">Transactions Parsed</p>
            </div>
            <div className="space-y-1">
              <p className="text-4xl md:text-5xl font-display font-bold text-blue-400 tracking-tight">99.5%</p>
              <p className="text-xs md:text-sm text-slate-400 font-medium uppercase tracking-wider">OCR Precision Rate</p>
            </div>
            <div className="space-y-1">
              <p className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">10,000+</p>
              <p className="text-xs md:text-sm text-slate-400 font-medium uppercase tracking-wider">Global Banks Supported</p>
            </div>
            <div className="space-y-1">
              <p className="text-4xl md:text-5xl font-display font-bold text-blue-400 tracking-tight">&lt; 10s</p>
              <p className="text-xs md:text-sm text-slate-400 font-medium uppercase tracking-wider">Average Process Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 3D AI Processing Transformation Pipeline Visual */}
      <AiProcessingPipeline3D onStartConverting={() => setView('converter')} />

      {/* 4. Stepper: How It Works with Subtle 3D Card Depth */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-900 tracking-tight">
            How Simple Is Bank Statement Conversion?
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Convert statements in four effortless steps. Our intelligent ledger layout engine validates all balances for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 perspective-1000">
          {[
            {
              step: '01',
              title: 'Upload Bank PDFs',
              desc: 'Drag & drop single or multi-page bank PDFs. StatementAI supports over 10,000 banks.',
              icon: Zap,
              color: 'bg-amber-100 text-amber-800'
            },
            {
              step: '02',
              title: 'AI Layout Extraction',
              desc: 'Our financial model isolates dates, descriptions, checks, debits, credits, and balances.',
              icon: Sparkles,
              color: 'bg-blue-100 text-blue-800'
            },
            {
              step: '03',
              title: 'Reconcile & Audit',
              desc: 'Our double-entry parser matches ending sums with your transaction logs for zero errors.',
              icon: FileCheck,
              color: 'bg-purple-100 text-purple-800'
            },
            {
              step: '04',
              title: 'Instant Download',
              desc: 'Save your clean transaction records directly as structured Excel, CSV, or JSON tables.',
              icon: FileSpreadsheet,
              color: 'bg-emerald-100 text-emerald-800'
            }
          ].map((item, index) => (
            <div 
              key={index} 
              className="relative bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-blue-200 transition-all duration-300 transform-style-3d hover:-translate-y-1.5 group"
            >
              <span className="absolute top-4 right-6 text-3xl font-display font-black text-slate-100 group-hover:text-blue-50 transition">
                {item.step}
              </span>
              <div className="space-y-4">
                <div className={`p-3 rounded-xl w-fit ${item.color} shadow-xs`}>
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display font-semibold text-lg text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Upgraded Feature Cards with 3D Depth & Subtle Perspective */}
      <section className="bg-slate-50/80 py-16 border-y border-slate-200/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">Features Overview</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-900 tracking-tight">
              Engineered Specially For Professional Accounting
            </h2>
            <p className="text-slate-600 text-base">
              Standard OCR converters leave columns scrambled. StatementAI understands financial ledger structures natively.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-1000">
            {[
              {
                title: "Layout-Aware OCR",
                desc: "Never deal with merged columns again. We read credit/debit margins perfectly even across multiple pages.",
                icon: Table
              },
              {
                title: "Volatile Zero-Storage Mode",
                desc: "Enable our strict HIPAA/SOC2 mode. Transactions are parsed in RAM and permanently deleted immediately after download.",
                icon: Lock
              },
              {
                title: "Automatic Classification",
                desc: "AI scans merchant descriptions to automatically assign spending categories, cutting hours of manual bookkeeping categorization.",
                icon: Sparkles
              },
              {
                title: "Balance Validation Audit",
                desc: "Our engine executes automatic accounting balance checks: Starting Balance + Deposits - Withdrawals = Ending Balance.",
                icon: ShieldCheck
              },
              {
                title: "Multiple Export Formats",
                desc: "Download native Excel (.xlsx), universal CSV, or developer-friendly JSON structured outputs in one click.",
                icon: FileSpreadsheet
              },
              {
                title: "Smart Field Mapping",
                desc: "Reorder and rename columns (e.g. mapping 'Transaction Amount' to 'Debit') to fit your custom QuickBooks or Xero configurations.",
                icon: Database
              }
            ].map((feature, idx) => (
              <div 
                key={idx} 
                className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 transform-style-3d hover:-translate-y-1.5 space-y-4"
                style={{
                  boxShadow: '0 4px 20px -2px rgba(15, 23, 42, 0.05), 0 0 0 1px rgba(241, 245, 249, 1)'
                }}
              >
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl w-fit shadow-xs">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h4 className="font-display font-semibold text-lg text-slate-900">{feature.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Enterprise Security 3D Section */}
      <Security3DSection setView={setView} />

      {/* 7. Interactive ROI Estimator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-8 md:p-12 text-white shadow-2xl border border-blue-400/20 relative overflow-hidden">
          
          {/* Subtle Ambient Light Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Estimator Controls */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="font-display font-bold text-2xl md:text-3xl text-white tracking-tight">
                How much time & cost are you losing to manual data entry?
              </h3>
              <p className="text-blue-100 text-sm md:text-base leading-relaxed">
                Adjust the sliders below based on your bookkeeping team's monthly workload to view your savings with StatementAI.
              </p>

              {/* Sliders */}
              <div className="space-y-5 bg-white/10 p-6 rounded-2xl border border-white/15 backdrop-blur-md shadow-inner">
                {/* Statements Count */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Statements per Month</span>
                    <span className="font-mono bg-blue-500/50 px-2 py-0.5 rounded text-white">{statementsCount} accounts</span>
                  </div>
                  <input
                    id="slider-statements"
                    type="range"
                    min="1"
                    max="100"
                    value={statementsCount}
                    onChange={(e) => setStatementsCount(parseInt(e.target.value))}
                    className="w-full accent-blue-200 cursor-pointer"
                  />
                </div>

                {/* Avg Pages */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Avg. Pages per Statement</span>
                    <span className="font-mono bg-blue-500/50 px-2 py-0.5 rounded text-white">{pagesCount} pages</span>
                  </div>
                  <input
                    id="slider-pages"
                    type="range"
                    min="1"
                    max="20"
                    value={pagesCount}
                    onChange={(e) => setPagesCount(parseInt(e.target.value))}
                    className="w-full accent-blue-200 cursor-pointer"
                  />
                </div>

                {/* Hourly Rate */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Bookkeeper Hourly Rate</span>
                    <span className="font-mono bg-blue-500/50 px-2 py-0.5 rounded text-white">${hourlyRate}/hr</span>
                  </div>
                  <input
                    id="slider-rate"
                    type="range"
                    min="15"
                    max="150"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                    className="w-full accent-blue-200 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Calculations Dashboard */}
            <div className="lg:col-span-6 bg-slate-900 rounded-3xl border border-white/15 p-8 space-y-6 text-center md:text-left relative shadow-2xl">
              <div className="absolute top-4 right-4 text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full text-xs font-semibold border border-emerald-500/30 font-mono">
                Estimated ROI
              </div>

              <h4 className="font-display font-semibold text-lg text-slate-300">Your Monthly Savings Summary</h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-1">
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Hours Saved</span>
                  <p className="text-3xl md:text-4xl font-display font-black text-emerald-400 font-mono">
                    {hoursSaved} hrs
                  </p>
                  <span className="text-[10px] text-slate-500 block">Reduction in manual transcription</span>
                </div>

                <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-1">
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Billing Saved</span>
                  <p className="text-3xl md:text-4xl font-display font-black text-white font-mono">
                    ${dollarsSaved.toLocaleString()}
                  </p>
                  <span className="text-[10px] text-slate-500 block">Immediate payroll reclaimed</span>
                </div>
              </div>

              <div className="h-[1px] bg-slate-800"></div>

              <div className="flex items-center space-x-3 bg-blue-950/50 border border-blue-900/60 p-4 rounded-2xl text-left">
                <Clock className="h-5 w-5 text-blue-400 shrink-0" />
                <p className="text-xs text-blue-200 leading-relaxed">
                  With manual entry taking <strong className="text-white font-semibold">{manualHours} hours</strong>, StatementAI finishes the same volume in just <strong className="text-white font-semibold">{aiHours} hours</strong> (including review)!
                </p>
              </div>

              <button
                id="estimator-convert-btn"
                onClick={() => setView('converter')}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-4 rounded-xl shadow-lg shadow-emerald-500/20 cursor-pointer transition flex items-center justify-center space-x-2"
              >
                <span>Automate This Workload Now</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 8. Client Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">Testimonials</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-900 tracking-tight">
            Trusted By CPAs, Auditors, and Small Businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between hover:shadow-xl hover:border-blue-200 transition-all duration-300">
              <div className="space-y-4">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>
              
              <div className="flex items-center space-x-3.5 pt-6 border-t border-slate-100 mt-6">
                <img
                  src={t.avatar}
                  alt={t.author}
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <h5 className="font-semibold text-sm text-slate-900">{t.author}</h5>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Final Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-slate-900 text-white overflow-hidden p-8 md:p-16 text-center border border-slate-800 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h3 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight">
              Ready to automate your bank statements?
            </h3>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              No subscription or credit card needed. Just drag, drop, and download. Start saving time on reconciliation today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
              <button
                id="cta-bottom-start-btn"
                onClick={() => setView('converter')}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-xl transition cursor-pointer"
              >
                Convert Statement Now
              </button>
              <button
                id="cta-bottom-faq-btn"
                onClick={() => setView('faq')}
                className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold px-8 py-4 rounded-xl transition cursor-pointer"
              >
                Supported Formats FAQ
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Worldwide Conversion Solutions Internal Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SeoInternalLinks currentView="home" setView={setView} />
      </section>

    </div>
  );
}
