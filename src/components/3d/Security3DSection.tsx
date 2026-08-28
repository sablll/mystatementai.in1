/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Key, 
  Cpu, 
  EyeOff, 
  FileCheck, 
  CheckCircle, 
  ArrowRight 
} from 'lucide-react';
import { ActiveView } from '../../types';

interface Security3DSectionProps {
  setView?: (view: ActiveView) => void;
}

export default function Security3DSection({ setView }: Security3DSectionProps) {
  const [isShieldHovered, setIsShieldHovered] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="enterprise-security-3d-section">
      <div className="bg-slate-900 text-white rounded-3xl border border-slate-800 p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-2xl">
        
        {/* Subtle 3D Depth Ambient Lighting */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Column: Enterprise Security Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-400 font-mono">
              <ShieldCheck className="h-4 w-4" />
              <span>SOC2 Architecture & AES-256 Security</span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
              Institutional-Grade Security for Sensitive Financial Data
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We know financial statements contain confidential personal and corporate transaction records. StatementAI is built from the ground up with strict zero-knowledge architectures.
            </p>

            {/* 4 Security Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              
              <div className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/70 space-y-2 hover:border-slate-600 transition">
                <div className="flex items-center space-x-2.5 text-blue-400">
                  <div className="w-8 h-8 rounded-lg bg-blue-950/70 border border-blue-800/50 flex items-center justify-center">
                    <Cpu className="h-4 w-4 text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-sm text-white">Volatile RAM Processing</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Documents are parsed in transient memory. No raw bank PDFs are ever permanently stored or used to train external models.
                </p>
              </div>

              <div className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/70 space-y-2 hover:border-slate-600 transition">
                <div className="flex items-center space-x-2.5 text-emerald-400">
                  <div className="w-8 h-8 rounded-lg bg-emerald-950/70 border border-emerald-800/50 flex items-center justify-center">
                    <Lock className="h-4 w-4 text-emerald-400" />
                  </div>
                  <h3 className="font-semibold text-sm text-white">256-Bit TLS In-Transit</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Military-grade TLS 1.3 encryption secures every byte uploaded and downloaded from your workstation.
                </p>
              </div>

              <div className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/70 space-y-2 hover:border-slate-600 transition">
                <div className="flex items-center space-x-2.5 text-purple-400">
                  <div className="w-8 h-8 rounded-lg bg-purple-950/70 border border-purple-800/50 flex items-center justify-center">
                    <Key className="h-4 w-4 text-purple-400" />
                  </div>
                  <h3 className="font-semibold text-sm text-white">Encrypted PDF Support</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Unlock password-protected statements securely. Passwords are never sent across servers or logged.
                </p>
              </div>

              <div className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/70 space-y-2 hover:border-slate-600 transition">
                <div className="flex items-center space-x-2.5 text-amber-400">
                  <div className="w-8 h-8 rounded-lg bg-amber-950/70 border border-amber-800/50 flex items-center justify-center">
                    <EyeOff className="h-4 w-4 text-amber-400" />
                  </div>
                  <h3 className="font-semibold text-sm text-white">PII Masking & Privacy</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Automatic redaction filters mask account numbers and sensitive beneficiary identifiers in one click.
                </p>
              </div>

            </div>

            {setView && (
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => {
                    setView('privacy');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center space-x-1 cursor-pointer"
                >
                  <span>Read full Privacy & Data Retention Policy</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Right Column: 3D Shield Security Visual */}
          <div className="lg:col-span-5 flex justify-center perspective-1000">
            <div 
              onMouseEnter={() => setIsShieldHovered(true)}
              onMouseLeave={() => setIsShieldHovered(false)}
              className="relative w-full max-w-sm transform-style-3d cursor-pointer"
            >
              {/* Outer 3D Shield Card */}
              <div 
                className={`bg-slate-800/90 backdrop-blur-md rounded-3xl p-7 border border-slate-700/80 shadow-2xl transition-all duration-500 transform-style-3d animate-float-slow ${
                  isShieldHovered ? 'scale-105 border-blue-500/50 shadow-blue-500/10' : ''
                }`}
                style={{
                  transform: isShieldHovered ? 'rotateY(-6deg) rotateX(4deg) translateZ(20px)' : 'none'
                }}
              >
                {/* 3D Floating Shield Glyph with Nested Rings */}
                <div className="relative mx-auto w-32 h-32 flex items-center justify-center mb-6">
                  {/* Outer Pulsing Ring */}
                  <div className="absolute inset-0 rounded-full border border-blue-500/20 animate-pulse-soft" />
                  {/* Middle Ring */}
                  <div className="absolute inset-3 rounded-full border border-emerald-500/30" />
                  {/* Center Shield Core */}
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-emerald-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/30 transform-style-3d">
                    <ShieldCheck className="h-10 w-10 text-white animate-laser-glow" />
                  </div>
                </div>

                {/* Status Badges Stack */}
                <div className="space-y-2.5">
                  <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-emerald-400" />
                      <span className="text-xs font-semibold text-slate-200">Zero Document Storage</span>
                    </div>
                    <span className="font-mono text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/50">
                      ENFORCED
                    </span>
                  </div>

                  <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-blue-400" />
                      <span className="text-xs font-semibold text-slate-200">TLS 1.3 Transport</span>
                    </div>
                    <span className="font-mono text-[10px] text-blue-400 bg-blue-950/60 px-2 py-0.5 rounded border border-blue-800/50">
                      256-BIT
                    </span>
                  </div>

                  <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-700/80 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-purple-400" />
                      <span className="text-xs font-semibold text-slate-200">Ephemeral Memory OCR</span>
                    </div>
                    <span className="font-mono text-[10px] text-purple-400 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-800/50">
                      AUTO-PURGE
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
