"use client";

import React, { useState } from "react";
import { Plus, X } from "lucide-react";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Do I get lifetime access to courses?",
      a: "Yes, once you purchase a course, you have permanent access to all current and future curriculum updates for that specific title.",
    },
    {
      q: "Are there prerequisites for courses?",
      a: "Each course lists its specific requirements. We offer everything from entry-level fundamentals to advanced mastery programs.",
    },
    {
      q: "Can I get a refund if I'm not satisfied?",
      a: "We provide a 30-day satisfaction guarantee for all individual course purchases. If you're not satisfied, we'll process a full refund.",
    },
    {
      q: "Do you offer certificates of completion?",
      a: "Absolutely. Every course includes a blockchain-verified certificate of completion that can be added to your LinkedIn profile.",
    },
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-spacing px-4 md:px-margin-desktop bg-surface-container-lowest">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16 md:mb-20 space-y-4">
          <h2 className="font-heading text-3xl md:text-headline-lg text-white font-bold tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-base md:text-lg text-on-surface-variant">
            Detailed answers to everything you need to know.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="glass-card rounded-2xl p-6 md:p-7 cursor-pointer group hover:bg-white/[0.08]"
                onClick={() => handleToggle(i)}
              >
                <div className="flex justify-between items-center gap-4">
                  <h4 className="text-base md:text-lg text-white font-bold group-hover:text-primary transition-colors">
                    {faq.q}
                  </h4>
                  <div className="shrink-0 flex items-center justify-center w-6 h-6 text-white/40 group-hover:text-primary transition-colors">
                    {isOpen ? (
                      <X className="w-5 h-5 transition-transform duration-300 rotate-45" />
                    ) : (
                      <Plus className="w-5 h-5 transition-transform duration-300" />
                    )}
                  </div>
                </div>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-40 mt-6 border-t border-white/5 pt-6" : "max-h-0"
                  }`}
                >
                  <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                    {faq.a}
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
