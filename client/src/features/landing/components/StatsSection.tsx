"use client";

import React from "react";

export default function StatsSection() {
  const stats = [
    { value: "15K", label: "Total Courses", suffix: "+" },
    { value: "2M", label: "Active Students", suffix: "+" },
    { value: "500", label: "Expert Creators", suffix: "+" },
    { value: "94", label: "Completion Rate", suffix: "%" },
  ];

  return (
    <section className="py-16 md:py-20 px-4 md:px-margin-desktop border-y border-white/5 bg-surface-container-lowest/30 backdrop-blur-sm">
      <div className="max-w-container-max mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
        {stats.map((stat, i) => (
          <div key={i} className="space-y-1">
            <h3 className="font-heading text-4xl md:text-5xl text-white font-bold tracking-tighter">
              {stat.value}
              <span className="text-primary">{stat.suffix}</span>
            </h3>
            <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-on-surface-variant font-bold">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
