"use client";

import React from "react";
import { Megaphone } from "lucide-react";

export default function BecomeCreatorSection() {
  return (
    <section className="section-spacing px-4 md:px-margin-desktop bg-surface" id="about">
      <div className="max-w-container-max mx-auto rounded-[48px] p-8 md:p-16 lg:p-24 overflow-hidden relative border border-white/10 glass-panel">
        {/* Decorative Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-container/20 via-transparent to-transparent pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          <div className="max-w-2xl text-center lg:text-left space-y-8 md:space-y-10">
            <div className="space-y-4 md:space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-bold text-white tracking-tight leading-[1.1]">
                Share Your Knowledge, Empower Others
              </h2>
              <p className="text-base md:text-xl text-on-surface-variant leading-relaxed opacity-90">
                Join our community of elite creators. Impact students globally and build your professional brand on the most premium LMS.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 md:gap-6">
              <button className="bg-white text-[#15121b] font-heading font-bold px-8 md:px-10 py-4 md:py-5 rounded-2xl hover:bg-gray-200 transition-all shadow-xl active:scale-95 text-sm cursor-pointer">
                Start Teaching Today
              </button>
              <button className="glass-card text-white font-heading font-medium px-8 md:px-10 py-3.5 md:py-4.5 rounded-2xl hover:bg-white/10 transition-all border border-white/20 flex items-center gap-2 text-sm cursor-pointer">
                Read Creator Guide
              </button>
            </div>
          </div>
          <div className="hidden lg:block relative shrink-0">
            <div className="w-[300px] h-[300px] bg-primary-container/30 blur-[100px] rounded-full absolute -top-10 -right-10 pointer-events-none"></div>
            <Megaphone className="w-[200px] h-[200px] text-primary/20 relative z-10 stroke-[1.2]" />
          </div>
        </div>
      </div>
    </section>
  );
}
