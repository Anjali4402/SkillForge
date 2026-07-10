"use client";

import React, { useState } from "react";
import { Search, Sparkles, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenAuth: (tab: "login" | "signup") => void;
}

export default function Navbar({ onOpenAuth }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-[100] transition-all duration-300">
      <div className="glass-panel mx-auto max-w-container-max mt-4 rounded-2xl border-white/5 mx-4 md:mx-margin-desktop">
        <div className="flex justify-between items-center px-6 md:px-8 py-4">
          {/* Logo */}
          <div className="font-heading text-xl md:text-headline-md font-bold text-primary flex items-center gap-2 cursor-pointer group">
            <Sparkles className="text-primary-container transition-transform group-hover:scale-110 w-6 h-6 fill-primary" />
            <span className="tracking-tight">Lumina LMS</span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-10 font-heading text-xs uppercase tracking-widest font-semibold">
            <a className="text-primary border-b-2 border-primary pb-1" href="#">
              Home
            </a>
            <a
              className="text-on-surface-variant hover:text-white transition-colors"
              href="#courses"
            >
              Courses
            </a>
            <a
              className="text-on-surface-variant hover:text-white transition-colors"
              href="#instructors"
            >
              Instructors
            </a>
            <a
              className="text-on-surface-variant hover:text-white transition-colors"
              href="#about"
            >
              About
            </a>
            <a
              className="text-on-surface-variant hover:text-white transition-colors"
              href="#contact"
            >
              Contact
            </a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              aria-label="Search"
              className="text-on-surface-variant hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
            >
              <Search className="w-5 h-5" />
            </button>
            <div className="h-6 w-[1px] bg-white/10 mx-2"></div>
            <button
              className="text-on-surface font-heading text-sm px-5 py-2.5 rounded-xl hover:bg-white/5 transition-all cursor-pointer font-medium"
              onClick={() => onOpenAuth("login")}
            >
              Login
            </button>
            <button
              className="primary-gradient text-white font-heading text-sm px-6 py-2.5 rounded-xl hover:brightness-110 transition-all cta-shadow active:scale-95 cursor-pointer font-medium"
              onClick={() => onOpenAuth("signup")}
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              aria-label="Search"
              className="text-on-surface-variant hover:text-white p-2 rounded-full hover:bg-white/5"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              aria-label="Toggle Menu"
              className="text-on-surface-variant hover:text-white p-2 rounded-full hover:bg-white/5"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[calc(100%+8px)] left-4 right-4 glass-panel rounded-2xl border-white/5 p-6 flex flex-col gap-6 shadow-2xl z-50">
          <div className="flex flex-col gap-4 font-heading text-sm uppercase tracking-wider font-semibold">
            <a
              className="text-primary py-2 border-b border-white/5"
              href="#"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </a>
            <a
              className="text-on-surface-variant hover:text-white py-2 border-b border-white/5"
              href="#courses"
              onClick={() => setMobileMenuOpen(false)}
            >
              Courses
            </a>
            <a
              className="text-on-surface-variant hover:text-white py-2 border-b border-white/5"
              href="#instructors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Instructors
            </a>
            <a
              className="text-on-surface-variant hover:text-white py-2 border-b border-white/5"
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
            <a
              className="text-on-surface-variant hover:text-white py-2 border-b border-white/5"
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <button
              className="w-full text-on-surface font-heading text-sm py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all cursor-pointer font-medium text-center"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth("login");
              }}
            >
              Login
            </button>
            <button
              className="w-full primary-gradient text-white font-heading text-sm py-3 rounded-xl hover:brightness-110 transition-all cta-shadow active:scale-95 cursor-pointer font-medium text-center"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth("signup");
              }}
            >
              Sign Up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
