"use client";

import React from "react";
import { Mail, Phone, Globe, Share2 } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="section-spacing px-4 md:px-margin-desktop bg-surface relative" id="contact">
      {/* Background horizontal border */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
        {/* Left Side Info */}
        <div className="lg:col-span-5 space-y-10 md:space-y-12">
          <div className="space-y-4 md:space-y-6">
            <h2 className="font-heading text-3xl md:text-headline-lg text-white font-bold tracking-tight">
              Get in Touch
            </h2>
            <p className="font-sans text-base md:text-lg text-on-surface-variant max-w-md">
              Our dedicated support team is here to assist with courses, billing, or instructor inquiries.
            </p>
          </div>

          <div className="space-y-6 md:space-y-8">
            <div className="flex items-center gap-5 md:gap-6 group cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-all shrink-0">
                <Mail className="text-primary w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold mb-1">
                  Email Support
                </p>
                <p className="text-base md:text-lg text-white font-medium">support@luminalms.com</p>
              </div>
            </div>

            <div className="flex items-center gap-5 md:gap-6 group cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-all shrink-0">
                <Phone className="text-primary w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold mb-1">
                  Direct Phone
                </p>
                <p className="text-base md:text-lg text-white font-medium">+1 (800) 123-4567</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <a
              href="#"
              className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-white hover:border-primary transition-all"
              aria-label="Website"
            >
              <Globe className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-white hover:border-primary transition-all"
              aria-label="Share"
            >
              <Share2 className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel rounded-[32px] p-8 md:p-10 lg:p-12 border-white/10 shadow-2xl">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant/80 font-bold">
                  First Name
                </label>
                <input
                  className="bg-surface-container-low text-on-surface rounded-xl px-5 md:px-6 py-3.5 md:py-4 border border-white/5 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all outline-none text-sm md:text-base"
                  placeholder="Jane"
                  type="text"
                  required
                />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant/80 font-bold">
                  Last Name
                </label>
                <input
                  className="bg-surface-container-low text-on-surface rounded-xl px-5 md:px-6 py-3.5 md:py-4 border border-white/5 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all outline-none text-sm md:text-base"
                  placeholder="Doe"
                  type="text"
                  required
                />
              </div>
              <div className="flex flex-col gap-3 md:col-span-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant/80 font-bold">
                  Email Address
                </label>
                <input
                  className="bg-surface-container-low text-on-surface rounded-xl px-5 md:px-6 py-3.5 md:py-4 border border-white/5 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all outline-none text-sm md:text-base"
                  placeholder="jane@example.com"
                  type="email"
                  required
                />
              </div>
              <div className="flex flex-col gap-3 md:col-span-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant/80 font-bold">
                  Your Message
                </label>
                <textarea
                  className="bg-surface-container-low text-on-surface rounded-xl px-5 md:px-6 py-3.5 md:py-4 border border-white/5 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all outline-none resize-none text-sm md:text-base"
                  placeholder="How can we help you succeed?"
                  rows={5}
                  required
                />
              </div>
              <div className="md:col-span-2">
                <button
                  className="w-full primary-gradient text-white font-heading font-bold py-4 md:py-5 rounded-2xl hover:brightness-110 transition-all cta-shadow active:scale-[0.98] text-sm md:text-base cursor-pointer"
                  type="submit"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
