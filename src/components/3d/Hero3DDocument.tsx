/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  FileSpreadsheet, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  TrendingUp, 
  FileText,
  Building2,
  Lock,
  Layers
} from 'lucide-react';

interface Hero3DDocumentProps {
  onStartConverting?: () => void;
}

export default function Hero3DDocument({ onStartConverting }: Hero3DDocumentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState<number>(0);
  const [rotateY, setRotateY] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [glossPos, setGlossPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalize coordinates from -1 to 1
    const normX = (x / rect.width) * 2 - 1;
    const normY = (y / rect.height) * 2 - 1;

    // Gentle tilt angles (Max 8 degrees X, 10 degrees Y)
    setRotateX(-normY * 7);
    setRotateY(normX * 9);
    setGlossPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-lg mx-auto perspective-1200 py-6 select-none"
      id="hero-3d-document-wrapper"
    >
      {/* Ambient 3D Depth Glow Backdrops */}
      <div 
        className="absolute -top-10 -right-10 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl pointer-events-none transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${rotateY * 2}px, ${-rotateX * 2}px, -40px)`
        }}
      />
      <div 
        className="absolute -bottom-8 -left-8 w-60 h-60 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${-rotateY * 2}px, ${rotateX * 2}px, -40px)`
        }}
      />

      {/* Main 3D Card Stage with Preserve-3D */}
      <div 
        className="relative transform-style-3d transition-transform duration-200 ease-out animate-float-slow"
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) ${isHovered ? 'scale3d(1.02, 1.02, 1.02)' : 'scale3d(1, 1, 1)'}`
        }}
      >
        {/* Layer 0: Background Paper Shadow Offset (Layered depth stack) */}
        <div 
          className="absolute inset-0 bg-slate-200/70 rounded-3xl -rotate-2 transform-style-3d transition-all duration-300 pointer-events-none"
          style={{
            transform: 'translate3d(6px, 12px, -24px)'
          }}
        />
        <div 
          className="absolute inset-0 bg-blue-100/60 rounded-3xl rotate-1 transform-style-3d transition-all duration-300 pointer-events-none"
          style={{
            transform: 'translate3d(-4px, 6px, -12px)'
          }}
        />

        {/* Layer 1: Foreground Statement Card */}
        <div 
          className="relative bg-white/95 backdrop-blur-md rounded-3xl border border-slate-200/90 shadow-2xl p-6 sm:p-7 overflow-hidden transform-style-3d"
          style={{
            boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.8) inset'
          }}
        >
          {/* Dynamic Light Sweep Reflection */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-40 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle 280px at ${glossPos.x}% ${glossPos.y}%, rgba(255,255,255,0.9), transparent 70%)`
            }}
          />

          {/* Laser Scanning Beam (Subtle AI extraction effect) */}
          <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent pointer-events-none opacity-70 animate-scan-beam z-20 shadow-[0_0_12px_rgba(59,130,246,0.8)]" />

          {/* Statement Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5 transform-style-3d"
            style={{ transform: 'translate3d(0, 0, 10px)' }}>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-display font-bold text-sm text-slate-900">GLOBAL COMMERCIAL BANK</span>
                  <span className="bg-emerald-100 text-emerald-700 text-[9px] font-bold px-1.5 py-0.5 rounded font-mono">VERIFIED</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">ACCOUNT: •••• 8492 • USD</span>
              </div>
            </div>
            <div className="text-right">
              <span className="font-mono text-[10px] bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md text-slate-600 font-semibold">
                STATEMENT_Q2.PDF
              </span>
            </div>
          </div>

          {/* Statement Summary Ribbon */}
          <div 
            className="bg-slate-50/90 rounded-xl p-3 border border-slate-200/70 grid grid-cols-3 gap-2 text-center mb-4 transform-style-3d"
            style={{ transform: 'translate3d(0, 0, 15px)' }}
          >
            <div>
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Opening</span>
              <span className="font-mono text-xs font-semibold text-slate-700">$12,450.00</span>
            </div>
            <div className="border-x border-slate-200/80">
              <span className="text-[9px] uppercase tracking-wider text-emerald-600 font-bold block">Net Credits</span>
              <span className="font-mono text-xs font-bold text-emerald-600">+$18,920.50</span>
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-wider text-slate-900 font-bold block">Ending Bal.</span>
              <span className="font-mono text-xs font-bold text-slate-900">$26,842.10</span>
            </div>
          </div>

          {/* 3D Parsed Transaction Lines */}
          <div 
            className="space-y-2 mb-5 transform-style-3d"
            style={{ transform: 'translate3d(0, 0, 18px)' }}
          >
            <div className="flex items-center justify-between text-[11px] bg-white p-2.5 rounded-lg border border-slate-100 shadow-xs hover:border-blue-200 transition">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono text-slate-400">06/02</span>
                <span className="font-medium text-slate-800">Stripe Payout Ref #8921</span>
              </div>
              <span className="font-mono font-bold text-emerald-600">+$4,850.00</span>
            </div>

            <div className="flex items-center justify-between text-[11px] bg-white p-2.5 rounded-lg border border-slate-100 shadow-xs hover:border-blue-200 transition">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono text-slate-400">06/05</span>
                <span className="font-medium text-slate-800">AWS Cloud Infrastructure</span>
              </div>
              <span className="font-mono font-bold text-rose-600">-$428.50</span>
            </div>

            <div className="flex items-center justify-between text-[11px] bg-white p-2.5 rounded-lg border border-slate-100 shadow-xs hover:border-blue-200 transition">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono text-slate-400">06/08</span>
                <span className="font-medium text-slate-800">Client Retainer Inflow</span>
              </div>
              <span className="font-mono font-bold text-emerald-600">+$3,200.00</span>
            </div>
          </div>

          {/* Footer Conversion Bar */}
          <div 
            className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs transform-style-3d"
            style={{ transform: 'translate3d(0, 0, 12px)' }}
          >
            <div className="flex items-center space-x-1.5 text-slate-500 font-medium text-[11px]">
              <Lock className="h-3.5 w-3.5 text-blue-600" />
              <span>256-Bit Encrypted Memory</span>
            </div>
            <div className="flex items-center space-x-1 font-mono text-[10px]">
              <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-bold">
                XLSX
              </span>
              <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded font-bold">
                CSV
              </span>
              <span className="bg-violet-50 text-violet-700 border border-violet-200 px-2 py-0.5 rounded font-bold">
                JSON
              </span>
            </div>
          </div>
        </div>

        {/* Layer 2: Floating 3D Badge (Top Right) - AI Layout Recognition */}
        <div 
          className="absolute -top-3 -right-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3.5 py-2 rounded-2xl shadow-xl shadow-blue-500/30 flex items-center space-x-2 transform-style-3d transition-transform duration-300"
          style={{
            transform: `translate3d(${rotateY * 0.8}px, ${-rotateX * 0.8}px, 35px)`
          }}
        >
          <Sparkles className="h-4 w-4 text-blue-200 animate-spin" style={{ animationDuration: '6s' }} />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-blue-200 font-bold font-mono">OCR Engine</p>
            <p className="text-xs font-bold whitespace-nowrap">99.5% Layout Precision</p>
          </div>
        </div>

        {/* Layer 3: Floating 3D Badge (Bottom Left) - Instant Excel Output */}
        <div 
          className="absolute -bottom-4 -left-3 bg-white/95 backdrop-blur-md border border-slate-200/90 text-slate-900 px-3.5 py-2 rounded-2xl shadow-xl flex items-center space-x-2.5 transform-style-3d transition-transform duration-300"
          style={{
            transform: `translate3d(${-rotateY * 0.7}px, ${rotateX * 0.7}px, 40px)`
          }}
        >
          <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <FileSpreadsheet className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-mono text-emerald-600 font-bold">Auto-Reconciled</p>
            <p className="text-xs font-bold text-slate-900 whitespace-nowrap">Excel & CSV Ready</p>
          </div>
        </div>

      </div>
    </div>
  );
}
