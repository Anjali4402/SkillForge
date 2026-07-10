"use client";

import React from "react";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-white/5 pt-16 md:pt-24 pb-12 px-4 md:px-margin-desktop">
      <div className="max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 mb-16 md:mb-24">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-6 md:space-y-8">
            <div className="font-heading text-xl md:text-2xl font-bold text-primary flex items-center gap-2">
              <Sparkles className="text-primary-container w-5 h-5 md:w-6 md:h-6 fill-primary" />
              <span>Lumina LMS</span>
            </div>
            <p className="text-on-surface-variant text-sm md:text-base leading-relaxed max-w-sm">
              Elevate your career through master-led instruction and immersive digital curricula. Designed for the modern professional.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-on-surface-variant hover:text-white transition-colors cursor-pointer"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-on-surface-variant hover:text-white transition-colors cursor-pointer"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-on-surface-variant hover:text-white transition-colors cursor-pointer"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Platform Columns */}
          <div className="lg:col-span-2 space-y-6 md:space-y-8">
            <h4 className="text-[10px] md:text-[11px] font-bold text-white uppercase tracking-[0.2em]">
              Platform
            </h4>
            <ul className="space-y-3 md:space-y-4 font-sans text-sm">
              <li>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                  Browse Courses
                </a>
              </li>
              <li>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                  Top Categories
                </a>
              </li>
              <li>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                  Pricing Plans
                </a>
              </li>
              <li>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                  For Business
                </a>
              </li>
            </ul>
          </div>

          {/* Community Column */}
          <div className="lg:col-span-3 space-y-6 md:space-y-8">
            <h4 className="text-[10px] md:text-[11px] font-bold text-white uppercase tracking-[0.2em]">
              Community
            </h4>
            <ul className="space-y-3 md:space-y-4 font-sans text-sm">
              <li>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                  Become an Instructor
                </a>
              </li>
              <li>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                  Success Stories
                </a>
              </li>
              <li>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                  Articles &amp; Resources
                </a>
              </li>
              <li>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                  Expert Events
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="lg:col-span-3 space-y-6 md:space-y-8">
            <h4 className="text-[10px] md:text-[11px] font-bold text-white uppercase tracking-[0.2em]">
              Legal
            </h4>
            <ul className="space-y-3 md:space-y-4 font-sans text-sm">
              <li>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                  Terms of Service
                </a>
              </li>
              <li>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                  Accessibility
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Base */}
        <div className="pt-8 md:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-on-surface-variant text-xs md:text-[13px] text-center md:text-left">
            © 2026 Lumina LMS. All rights reserved. Built for professional mastery.
          </p>
          <div className="flex items-center gap-6 md:gap-8 text-xs md:text-[13px] text-on-surface-variant font-medium">
            <span className="hover:text-white cursor-pointer transition-colors">English (US)</span>
            <span className="hover:text-white cursor-pointer transition-colors">USD ($)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
