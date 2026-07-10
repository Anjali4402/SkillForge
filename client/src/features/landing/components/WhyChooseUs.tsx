"use client";

import React from "react";
import Image from "next/image";
import { GraduationCap, Infinity as InfinityIcon, Laptop } from "lucide-react";

export default function WhyChooseUs() {
  const benefits = [
    {
      title: "Expert Instructors",
      desc: "Learn directly from vetted veterans at top-tier tech firms like Google, Meta, and Netflix.",
      icon: GraduationCap,
    },
    {
      title: "Lifetime Access",
      desc: "One-time investment for perpetual access to content, future updates, and community.",
      icon: InfinityIcon,
    },
    {
      title: "Learn Anywhere",
      desc: "Seamless multi-device experience across desktop, mobile, and specialized apps.",
      icon: Laptop,
    },
  ];

  return (
    <section className="section-spacing px-4 md:px-margin-desktop bg-surface-container-lowest relative overflow-hidden">
      <div className="max-w-container-max mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left Side: Content & List */}
        <div className="space-y-10 md:space-y-12">
          <div className="space-y-4 md:space-y-6">
            <h2 className="font-heading text-3xl md:text-headline-lg text-white font-bold tracking-tight">
              Why Choose Lumina LMS?
            </h2>
            <p className="font-sans text-base md:text-body-lg text-on-surface-variant leading-relaxed max-w-xl">
              We provide a premium, distraction-free environment engineered for deep cognitive engagement and effective skill acquisition.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:gap-10">
            {benefits.map((benefit, i) => {
              const IconComponent = benefit.icon;
              return (
                <div key={i} className="flex items-start gap-5 md:gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass-panel border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary transition-all">
                    <IconComponent className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg md:text-xl text-white font-bold mb-2">
                      {benefit.title}
                    </h4>
                    <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Image with glows */}
        <div className="relative">
          <div className="absolute -inset-4 bg-primary-container/10 blur-3xl rounded-full pointer-events-none"></div>
          <div className="relative aspect-square lg:aspect-[4/5] rounded-[32px] overflow-hidden glass-panel border-white/10 p-2">
            <div className="relative w-full h-full rounded-[24px] overflow-hidden">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuD95ASFVmkToYHBgqNIt36VLZL9L88ckAgfh8YwVRG3HkbKY1g8YUfyShv1KIGEZMelLOMv2XbchoZFLRyGflSrZ5rTNSVrdsbdpXpiPFfx8gbYoQ___FYprMotIZXbPqXSSECKJyzbHXmAKUrnoTMoGsI9NCxTkzz97MfkR6HgD1o87k1zbxVCkNm7iQnjXf_eyH5NQ_PcmD9isflsC8bVVt6ghorpRqxgRapaQTVYx8SkYBimnKTfgs9tNkYuPzcIa7ubE0jnJ-"
                alt="Premium Learning Environment Visualization"
                fill
                className="object-cover opacity-90"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
