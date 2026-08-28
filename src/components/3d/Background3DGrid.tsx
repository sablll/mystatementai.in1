/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function Background3DGrid() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none -z-10" aria-hidden="true">
      {/* Soft Ambient Light Cones */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-blue-500/10 via-indigo-500/5 to-transparent rounded-full blur-3xl opacity-80" />
      <div className="absolute top-[600px] -left-40 w-[600px] h-[600px] bg-sky-400/5 rounded-full blur-3xl" />
      <div className="absolute top-[1200px] -right-40 w-[600px] h-[600px] bg-indigo-400/5 rounded-full blur-3xl" />

      {/* Subtle Perspective Coordinate Lines (3D Grid Floor Effect) */}
      <div 
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #0f172a 1px, transparent 1px),
            linear-gradient(to bottom, #0f172a 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 85%)'
        }}
      />
    </div>
  );
}
