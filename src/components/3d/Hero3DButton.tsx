/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

interface Hero3DButtonProps {
  onClick: () => void;
  id?: string;
  className?: string;
}

export default function Hero3DButton({ onClick, id = 'hero-start-btn', className = '' }: Hero3DButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalized between -1 and 1
    const normX = (x / rect.width) * 2 - 1;
    const normY = (y / rect.height) * 2 - 1;

    // Subtle 3D tilt (max 4.5 deg)
    setTilt({
      x: -normY * 4,
      y: normX * 5.5,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPressed(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className="relative inline-block w-full sm:w-auto perspective-1000 select-none group">
      {/* 3D Ambient Blue Glow Halo */}
      <div 
        className={`absolute -inset-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 rounded-2xl blur-lg transition-all duration-300 pointer-events-none ${
          isHovered ? 'opacity-55 scale-105' : 'opacity-25 scale-100'
        }`}
        style={{
          transform: isHovered 
            ? `translate3d(${tilt.y * 0.8}px, ${-tilt.x * 0.8}px, -10px)` 
            : 'none'
        }}
      />

      {/* 3D Physical Extruded Button */}
      <button
        ref={buttonRef}
        id={id}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onTouchStart={() => setIsPressed(true)}
        onTouchEnd={() => setIsPressed(false)}
        className={`relative w-full sm:w-auto bg-gradient-to-b from-blue-500 via-blue-600 to-blue-700 text-white font-semibold px-8 py-4 rounded-xl cursor-pointer flex items-center justify-center space-x-2.5 transition-all duration-200 transform-style-3d text-base tracking-wide ${className}`}
        style={{
          transform: isPressed 
            ? 'translateY(3px) scale(0.98)' 
            : isHovered 
              ? `translateY(-2px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` 
              : 'translateY(0px)',
          boxShadow: isPressed
            ? '0 1px 0 #1e40af, 0 3px 8px rgba(37, 99, 235, 0.25), inset 0 1px 1px rgba(0, 0, 0, 0.2)'
            : isHovered
              ? '0 5px 0 #1d4ed8, 0 7px 0 #1e40af, 0 18px 28px -4px rgba(37, 99, 235, 0.45), 0 8px 16px -2px rgba(15, 23, 42, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.4)'
              : '0 4px 0 #1d4ed8, 0 6px 0 #1e40af, 0 12px 20px -4px rgba(37, 99, 235, 0.35), 0 4px 8px -2px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.35)',
        }}
      >
        {/* Subtle Top Highlight Glare */}
        <div className="absolute inset-x-3 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none" />

        {/* Button Label */}
        <span className="relative z-10 text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)] font-semibold">
          Start Converting Free
        </span>

        {/* Dynamic Forward Arrow */}
        <ArrowRight 
          className={`h-5 w-5 relative z-10 transition-transform duration-200 ease-out drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)] ${
            isHovered ? 'translate-x-1.5' : 'translate-x-0'
          }`} 
        />
      </button>
    </div>
  );
}
