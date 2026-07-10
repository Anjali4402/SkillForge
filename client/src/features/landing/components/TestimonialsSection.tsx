"use client";

import React from "react";
import Image from "next/image";
import { Star, StarHalf, Quote } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "James Wilson",
      role: "Frontend Dev",
      quote: "The React course was transformative. I went from struggling with hooks to building complex systems. Landed a mid-level job shortly after.",
      rating: 5,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1K5y6OmQc0OPI6eMONM9v8pnqWHJ3A7bkCEZAAfjGFvm-l3IZBgJ4bioH88USIlvpKzeSsd3I65CAsejLmNkD_WzfzOCtdbbs_HZbiN9QK2Eucn3Ej4almxtCTsPuf0L-gQ1ZiTTCoR7aZdcx7-NUmi9v9yRr_oIVfK-rMKnfGdhVoTEcvwXAbA_0MgST5zdE4TsdEasJ6tETcvoIWrFSl0faLtJq83qLyIbuGwR-rx6HnrqQecpptlRf_qm2ztOa0iqH4xTVYlk-",
    },
    {
      name: "Anita Patel",
      role: "Product Designer",
      quote: "As a self-taught designer, the UI/UX Masterclass gave me the formal foundation I needed. The Figma workflows are exactly what we use now.",
      rating: 5,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKskWfpLkrhUkg-2OL21Syc1LcG8OKMU2EwiY1LnqwKnbMjzy_d2Ow4rK1vTUy5zl4Jr5Pf0q_A7Hqzh9-fReMKy28al0Z7xccVDW34cUnHvzKBhdpmGU-sgRvkw-3zafJ7FD0iuyj7zdY_OoWSqm7uvI22D4JGVhstldY2GiHmmy2k7RYm5-l52_0FEEpurf6PIG98M-33p6ukR_UYfSh94ojuXgn9R2cskLlcfiBF6rrM72SMA5rgJGIG2CatP6G2CUVFq7pUbME",
    },
    {
      name: "David Kim",
      role: "Data Analyst",
      quote: "Dr. Chen's ML course is challenging but rewarding. The platform's player and built-in editor made following along seamless and intuitive.",
      rating: 4.5,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUuGx6qOm7G6AX4avmuRph_KDXhJktKoCvbRMe_KJpYY2IPMerQfFrs_h9mZ3Nh6FWR7ruSYnARv5FbgP3HmPdH3rhiPlDE99swaiKK7C-CJEeL-6E4E8glkNWihdjXlU26lo6Al9T5LiawMfgyRNVGwI-FoB72wkJDRSq7KJHwk5kPQgVMIe5n7ZRDSegnl4bI5T4KppE4MUkr_nnmtP5-z2UZjas-a5jjdNas76J4E0TG1iDM-T3JKYGQyAm4Wkl8y2l8fa4bA1s",
    },
  ];

  const renderStars = (rating: number) => {
    const stars = [];
    const floor = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < floor) {
        stars.push(<Star key={i} className="w-3.5 h-3.5 text-[#FBBF24] fill-[#FBBF24] shrink-0" />);
      } else if (i === floor && hasHalf) {
        stars.push(<StarHalf key={i} className="w-3.5 h-3.5 text-[#FBBF24] fill-[#FBBF24] shrink-0" />);
      } else {
        stars.push(<Star key={i} className="w-3.5 h-3.5 text-white/10 shrink-0" />);
      }
    }
    return stars;
  };

  return (
    <section className="section-spacing px-4 md:px-margin-desktop bg-surface-container-lowest">
      <div className="max-w-container-max mx-auto">
        <h2 className="font-heading text-3xl md:text-headline-lg text-white font-bold tracking-tight text-center mb-16 md:mb-24">
          Student Success Stories
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <div
              key={i}
              className="glass-card p-8 md:p-10 rounded-[32px] relative overflow-hidden group flex flex-col justify-between"
            >
              {/* Quote Background Accent */}
              <Quote className="absolute -top-4 -right-4 w-[120px] h-[120px] text-white/5 pointer-events-none group-hover:text-primary/10 transition-colors z-0" />

              <div className="relative z-10">
                <div className="flex gap-1 mb-6 md:mb-8">{renderStars(test.rating)}</div>
                <p className="text-on-surface-variant text-base md:text-lg italic leading-relaxed mb-8 md:mb-10">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-4 relative z-10 mt-auto">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white/10 shrink-0">
                  <Image
                    src={test.avatar}
                    alt={test.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div>
                  <h4 className="text-white font-bold">{test.name}</h4>
                  <p className="text-[10px] uppercase tracking-widest text-primary font-bold">
                    {test.role}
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
