"use client";

import React from "react";
import { Code, Palette, Cpu, BarChart3, ArrowRight } from "lucide-react";

export default function CategoriesSection() {
  const categories = [
    {
      title: "Web Development",
      courses: "2,400+ Specialized Courses",
      icon: Code,
    },
    {
      title: "UI/UX Design",
      courses: "1,200+ Specialized Courses",
      icon: Palette,
    },
    {
      title: "AI & Machine Learning",
      courses: "800+ Specialized Courses",
      icon: Cpu,
    },
    {
      title: "Data Science",
      courses: "1,500+ Specialized Courses",
      icon: BarChart3,
    },
  ];

  return (
    <section className="section-spacing px-4 md:px-margin-desktop bg-surface" id="categories">
      <div className="max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-10 mb-16 md:mb-20">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl md:text-headline-lg text-white mb-4 md:mb-6 font-bold tracking-tight">
              Explore Categories
            </h2>
            <p className="font-sans text-base md:text-lg text-on-surface-variant">
              Thousands of premium courses from top industry experts, curated for your specific career trajectory.
            </p>
          </div>
          <button className="group text-primary hover:text-white font-heading font-semibold text-xs md:text-sm uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer">
            View All{" "}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => {
            const IconComponent = cat.icon;
            return (
              <div key={i} className="glass-card rounded-2xl p-8 flex flex-col gap-8 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-primary-container/20 group-hover:border-primary-container/30 transition-all shrink-0">
                  <IconComponent className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg md:text-xl text-white font-bold mb-2 group-hover:text-primary transition-colors">
                    {cat.title}
                  </h4>
                  <p className="text-on-surface-variant text-sm md:text-base font-medium">
                    {cat.courses}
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
