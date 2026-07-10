"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Terminal } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-36 md:pt-40 pb-20 md:pb-24 px-4 md:px-margin-desktop overflow-hidden bg-surface-container-lowest">
      {/* Sophisticated Abstract Background Blurs */}
      <div className="absolute top-[10%] -right-[5%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-primary-container/20 rounded-full blur-[80px] md:blur-[140px] pointer-events-none opacity-50"></div>
      <div className="absolute -bottom-[10%] -left-[5%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-secondary-container/15 rounded-full blur-[70px] md:blur-[120px] pointer-events-none opacity-40"></div>

      <div className="max-w-container-max mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Hero Left Content */}
        <div className="lg:col-span-6 flex flex-col gap-8 md:gap-10">
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-container"></span>
              </span>
              <span className="font-heading text-[10px] md:text-xs text-primary-fixed uppercase tracking-[0.15em] font-bold">
                v2.0 Platform Live
              </span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[72px] lg:leading-[1.1] tracking-tight text-white font-bold">
              Master Your Future <br className="hidden md:block" /> with{" "}
              <span className="text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                World-Class
              </span>{" "}
              <br className="hidden md:block" /> Learning
            </h1>
            <p className="font-sans text-sm md:text-body-lg text-on-surface-variant max-w-lg leading-relaxed opacity-90">
              Join thousands of learners and experts on the most advanced platform for professional
              growth. Elevate your skills with deep, immersive learning.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <a
              href="#courses"
              className="bg-primary text-on-primary font-heading font-bold px-8 md:px-10 py-3.5 md:py-4.5 rounded-2xl hover:brightness-110 transition-all shadow-xl flex items-center gap-3 active:scale-95 text-sm"
            >
              Explore Courses
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#about"
              className="glass-card text-white font-heading font-medium px-8 md:px-10 py-3.5 md:py-4.5 rounded-2xl hover:bg-white/10 transition-all border border-white/20 flex items-center gap-2 text-sm"
            >
              Become a Creator
            </a>
          </div>
        </div>

        {/* Hero Right Visuals */}
        <div className="lg:col-span-6 relative">
          <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden glass-panel border-white/10 p-2 group">
            <div className="relative w-full h-full rounded-[24px] overflow-hidden opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYCwCst4H63kAl3ZIPaXYH4OA6sazfioYBFaJTYP7ONhvhmeWYHi2zgS3-m7EYx6TKMIf3k1s0kBRYk3phsNa_IIoSrU0LZVCw_FgKPo3aWCVA7LZFyPKTAgaut1o2k4Kv3JWjoMJ5hAd34wrXWvf5ewExEZ5yWrz91a-XKI0RGf-hqG3Z4y2q35uCeIeEyVl6mLDo44E1RVpUVdI9Wh0uob0wNZ6P41C2G_kvFkQnHRmVfTBTnT5yRDXSPM14ajn_excf9snv44UE"
                alt="A highly detailed, futuristic 3D illustration of a modern learning environment. A glowing holographic interface floats above a sleek, dark desk. The scene is illuminated by neon violet and soft blue lights."
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Interactive Overlay UI */}
            <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 glass-panel rounded-2xl p-4 md:p-6 border-white/10 shadow-2xl animate-float">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary-container/20 flex items-center justify-center border border-primary-container/20 shrink-0">
                    <Terminal className="text-primary w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white text-sm md:text-base font-semibold">
                      Advanced React Architecture
                    </h4>
                    <p className="text-on-surface-variant text-[10px] md:text-xs">
                      75% Complete • Next Lesson: Server Components
                    </p>
                  </div>
                </div>
                <span className="text-primary text-xs md:text-sm font-bold shrink-0">In Progress</span>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="w-[75%] h-full primary-gradient rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
