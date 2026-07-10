"use client";

import React from "react";
import Image from "next/image";

export default function InstructorsSection() {
  const instructors = [
    {
      name: "Sarah Jenkins",
      role: "Senior Frontend Eng.",
      rating: "4.9",
      students: "12K",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfWcmDO4UYuyEXGkP6IaOeGS47OBoMmHUSn_dsouHy9MJt1OGtHiXM8qD1tGyUXkG1n06StPxoEGXxjxQn56keNysiwNlnGlyD_xcPe0GzLVcHCZXUPHKUL6A2DO4FJo9N3UIyqD5UtBcO3H0bUty526VN9sI99-epVC4scCkUXpWB7_9uAgdixruY6BqwaZaWvpKbyROL7UOZHZbVHOsFoOfqYmZEIhRoPJLqK9Oe502eQnoFwpSn-kdL_QVdMH3AynCH4nW42K5f",
    },
    {
      name: "Marcus Torres",
      role: "UX Director",
      rating: "4.8",
      students: "8K",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDmyPkkTTnEpH2_fWXPrZmXyohwNXdKQQhR57qUPm69z7oj3Cd4bJ-oe3Gnv2eirP-sYPzLoVobkdfv6P9G68LrQNQbD_ViJzPVnXRhmjXK3jlW-XZU9jqj-gFpt4L3h6eFIaGQwNS2zyLuaAFJrsdJIfAKURKHe7sXPx3MG9nFPQSY-jhRV46CYE1PEl_cpSKcv73wwAnvvw6dJlQdhqPO6g4joFtS1Elb8WM37KyTLSsTgcblUmtJ7bsG1GCzwhuW5prjhJAnNVI",
    },
    {
      name: "Dr. Wei Chen",
      role: "AI Researcher",
      rating: "4.9",
      students: "20K",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPF_Y0-C14xWZ1wP_E2oBuGyE5DwH9vktVKKAPoLVcHb55ByfmUxPRkSAijoeO3k9UF9tV7kwvRiXA7YIMlsIR0S7MGLVYgbb5ddHDwdiShrTOyQVN2-q8UH7x8iVCqLkyOWhysxafFWFbTQhHIS91Nqn5xHdA-TPFK2Qv8RPaRmoFFq2Tsyr2Gjus7jin_gRZzDOapbGfQ1lF9qGlNPl-kTvRYZNQwKnpEO67-3bdqZARzEt6jIJXDj-078j70TgPp5RHrM3UkS8t",
    },
    {
      name: "Elena Rodriguez",
      role: "Cloud Architect",
      rating: "4.7",
      students: "5K",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAh8txjD4DYqKEiq_CJxChzOPyfHu1SqMUBi1CL4edZdMFnJONjGuVAzV0T3O1epW3tP-v9kODcbOCvuJeGyTn_B7YpODG4_sHmXqYK0wqB0vJZW-pDKQ0CuBD1mCWZGnjSRgfrucE4hJR1uXRpV0nDPxVs8Zfpj4Cs6CK_1WgBmUYSoLq043A-ktjlFgs-OyATukntLss1KmYqYdM0s6YUg_9e8J13Jyj99lGQWvmW4oeoikpmMu7V5bSQLT1DHPMq3c8dUoNZCQE4",
    },
  ];

  return (
    <section className="section-spacing px-4 md:px-margin-desktop bg-surface" id="instructors">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-16 md:mb-24 space-y-4 md:space-y-6">
          <h2 className="font-heading text-3xl md:text-headline-lg text-white font-bold tracking-tight">
            Learn from the Best
          </h2>
          <p className="font-sans text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto">
            Instructors at Lumina are current leaders at major tech entities, bringing real-world insights.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {instructors.map((ins, i) => (
            <div
              key={i}
              className="glass-card rounded-[32px] p-8 flex flex-col items-center text-center group"
            >
              <div className="relative mb-8 shrink-0">
                {/* Dashed outer border spinning slowly */}
                <div className="absolute -inset-2 rounded-full border border-dashed border-primary/30 animate-[spin_20s_linear_infinite] group-hover:border-primary/60 transition-all"></div>
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-surface relative z-10 shadow-xl">
                  <div className="relative w-full h-full">
                    <Image
                      src={ins.avatar}
                      alt={ins.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="128px"
                    />
                  </div>
                </div>
              </div>
              <h3 className="text-xl text-white font-bold mb-2">{ins.name}</h3>
              <p className="text-primary font-heading font-bold text-xs uppercase tracking-widest mb-6">
                {ins.role}
              </p>
              <div className="grid grid-cols-2 gap-8 w-full pt-6 border-t border-white/5">
                <div>
                  <p className="text-white font-bold text-lg">{ins.rating}</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold">
                    Rating
                  </p>
                </div>
                <div>
                  <p className="text-white font-bold text-lg">{ins.students}</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold">
                    Students
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
