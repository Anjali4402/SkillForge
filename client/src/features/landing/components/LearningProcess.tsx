"use client";

import React from "react";
import { Search, ShoppingCart, PlayCircle, Trophy } from "lucide-react";

export default function LearningProcess() {
  const steps = [
    {
      title: "1. Discover",
      desc: "Browse our curated catalog of elite-level digital courses.",
      icon: Search,
    },
    {
      title: "2. Enroll",
      desc: "Securely join with instant access to all curriculum assets.",
      icon: ShoppingCart,
    },
    {
      title: "3. Immerse",
      desc: "Engage with cinematic video content and practical tasks.",
      icon: PlayCircle,
    },
    {
      title: "4. Achieve",
      desc: "Earn industry-recognized certification and showcase skills.",
      icon: Trophy,
    },
  ];

  return (
    <section className="section-spacing px-4 md:px-margin-desktop bg-surface relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="max-w-container-max mx-auto text-center">
        <h2 className="font-heading text-3xl md:text-headline-lg text-white mb-4 md:mb-6 font-bold">
          How It Works
        </h2>
        <p className="font-sans text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto mb-16 md:mb-24">
          A refined, proven path to mastery through structured learning and practical application.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-[44px] left-[15%] right-[15%] h-[1px] border-t border-dashed border-white/10 z-0"></div>

          {steps.map((step, i) => {
            const IconComponent = step.icon;
            return (
              <div key={i} className="flex flex-col items-center gap-6 md:gap-8 relative z-10 group">
                <div className="w-20 h-20 rounded-[24px] glass-panel border-white/10 flex items-center justify-center group-hover:border-primary group-hover:scale-110 transition-all shadow-xl shrink-0">
                  <IconComponent className="w-8 h-8 text-primary" />
                </div>
                <div className="space-y-3">
                  <h4 className="font-heading text-base md:text-lg text-white font-bold uppercase tracking-widest">
                    {step.title}
                  </h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed max-w-[200px] mx-auto">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
