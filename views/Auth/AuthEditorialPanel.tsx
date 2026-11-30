"use client";

import React from "react";
import { Icon } from "@iconify/react";

export const AuthEditorialPanel: React.FC = () => {
  return (
    <div className="relative hidden lg:flex flex-col justify-between p-10 xl:p-14 overflow-hidden bg-[#0e110d] text-white min-h-[720px] rounded-2xl m-3 lg:m-4">
      {/* Background image & gradient overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-1000 ease-out"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1600&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e0a] via-[#0b0e0a]/70 to-[#0b0e0a]/80" />
      <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#0b0e0a]/40 to-[#0b0e0a]/90" />

      {/* Top Bar inside Left Panel */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center text-white/90 shadow-inner">
            <Icon icon="mdi:watch" width={20} height={20} />
          </div>
          <div>
            <span className="block text-xs font-bold tracking-[0.18em] uppercase text-white">
              Fazli Watch House
            </span>
            <span className="block text-[10px] tracking-[0.14em] uppercase text-[#a3ad98] font-mono">
              Est. 1978 — Lahore
            </span>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/90 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#8ebd4a] animate-pulse" />
          <span>Certified pre-owned</span>
        </div>
      </div>

      {/* Center Copy */}
      <div className="relative z-10 my-auto py-12 max-w-[480px]">
        <div className="flex items-center gap-2.5 mb-4 text-[11px] font-mono tracking-[0.18em] uppercase text-[#b8ca9e]">
          <span className="w-6 h-[1px] bg-[#8ebd4a]" />
          <span>Heritage + Modern Luxury</span>
        </div>

        <h1 className="text-4xl xl:text-5xl font-bold leading-[1.08] tracking-[-0.035em] text-white">
          Good times. Great
          <br />
          <span className="font-serif italic font-normal text-[#dbe8c8]">
            watches.
          </span>
        </h1>

        <p className="mt-4 text-xs xl:text-sm text-[#b8c2af] leading-relaxed max-w-[380px]">
          Heritage timepieces, restored by hand in Lahore since 1978. Every
          second carries a story.
        </p>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mt-8">
          <div className="bg-white/[0.06] backdrop-blur-md border border-white/10 rounded-xl p-3.5 shadow-lg">
            <strong className="block text-xl xl:text-2xl font-bold text-white tracking-tight">
              12k+
            </strong>
            <span className="text-[10px] text-[#9fa996] uppercase tracking-wider block mt-0.5">
              Watches restored
            </span>
          </div>
          <div className="bg-white/[0.06] backdrop-blur-md border border-white/10 rounded-xl p-3.5 shadow-lg">
            <strong className="block text-xl xl:text-2xl font-bold text-white tracking-tight">
              47 yrs
            </strong>
            <span className="text-[10px] text-[#9fa996] uppercase tracking-wider block mt-0.5">
              Of craft
            </span>
          </div>
          <div className="bg-white/[0.06] backdrop-blur-md border border-white/10 rounded-xl p-3.5 shadow-lg">
            <strong className="block text-xl xl:text-2xl font-bold text-white tracking-tight">
              2-yr
            </strong>
            <span className="text-[10px] text-[#9fa996] uppercase tracking-wider block mt-0.5">
              House warranty
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Testimonial Card */}
      <div className="relative z-10 bg-white/[0.07] backdrop-blur-md border border-white/10 rounded-xl p-4 flex items-center gap-4 shadow-xl">
        <div className="flex -space-x-2 shrink-0">
          <div className="w-8 h-8 rounded-full bg-[#5b7538] border-2 border-[#121610] flex items-center justify-center text-[10px] font-bold text-white">
            AR
          </div>
          <div className="w-8 h-8 rounded-full bg-[#3d4d29] border-2 border-[#121610] flex items-center justify-center text-[10px] font-bold text-white">
            SK
          </div>
          <div className="w-8 h-8 rounded-full bg-white/20 border-2 border-[#121610] flex items-center justify-center text-[10px] font-bold text-white">
            +
          </div>
        </div>

        <p className="text-[11px] text-[#d6dfce] leading-relaxed italic">
          “My grandfather’s Rolex runs like new. Fazli is family.”
          <span className="not-italic text-white/80 font-medium ml-1">
            — Ahmed R., Karachi
          </span>
        </p>
      </div>
    </div>
  );
};

export default AuthEditorialPanel;
