"use client";

import React from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star, Sparkles } from "lucide-react";

export default function FeaturedCourses() {
  const courses = [
    {
      title: "Advanced React Patterns & Performance",
      description: "Master enterprise React architecture, concurrent mode, and high-performance patterns.",
      category: "Web Development",
      categoryColorClass: "bg-primary/10 text-primary",
      price: "$89.00",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzqJ4vT1E-CEv2dPx82ZmQ3hY-uFg_WcNg0sBax99N0G7HnRWb_Mox0niWQty11kKzOfXDkWD3nFy2zVSdzfqAMWdvKVMXDjzWxH5-NJFrBPaDMCsfDl_vItfXORw7auGM_dfnU0t4k-BNZzcMsWUWyxcVwHcdoiclszyF6lsKtAIWbhnpJ_raywHXvdmGdp6pkm0pVmo5b_i2SA_b0XnQBim9wHauysuxQ6C9YFmKvkQRFS4p6_tnJdyeOfoAX-_pKp40b1i2ugUS",
      instructor: {
        name: "Sarah Jenkins",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQLhOCWjxff-s20yWU7I1dzjqvH5W65oj6ZH77oF8jdTYBlr1Unwgt0WkWFPRMl6cwgV91MTJ9ykacOmjPxm6dI9IUfp3GsBJhE_guYlaQ5VdpNMmDPqiTi806kyC0xAjlqbm6PVnurOQfuvHMBJrPCo_9Q9w_KjaFvFknHMoMb474iKrVZkCi--4SpMEgMdcC2TD21qUMoQh37aehleAw2CzM5i4oLLYiCXXsYhbH14qDY2_Nn_cokNSYvPdTNrMj0CNPspTfqjJt",
      },
      rating: "4.9",
      isBestseller: true,
    },
    {
      title: "Complete UI/UX Design Masterclass",
      description: "Master the full design cycle from user research to advanced high-fidelity prototypes.",
      category: "Product Design",
      categoryColorClass: "bg-[#89ceff]/10 text-[#89ceff]",
      price: "$75.00",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSIWYOQ9ka4y5LOQA1VP9XDARIp6TM0q_J-yi2idOJZSRqYXusxGpUjWSz48Zk_AXWSjGobx8-KuTZ5SEBx0Is4f5afjBZD_cbnFVEwuydO6vcSc07Aqn2gjPX71_6OAZPYylsar6XjQjJ7aoWxDeuIJMpsoJ1F7tZ8MehMr9a-R4HqgdgMdyHW5MmjMts7MIhkoTGQMuLMjrKNJrfqh3qIvzHmq6KB4fIs15_ZbmaRplNx1m2LkL1FilJYHqQ36SyyyLOPnmp8uYA",
      instructor: {
        name: "Marcus Torres",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDYi4MZTzuSj_Q8y437ndezPhsRRhhNI9mjwmtwF94-lF_Ed-XrBAi00Tn0isOsYpABvpAlIjDvzojvibHxogWfksAq4XWJLkBvzBj-q7jbuPr8wwDYHV51Nd4RUcPtL7tuFi3pUtKlTTbQD7qhEP-a7BIUbqPk6KyDuDpv49zIlDkR2FrdzeRHexjYHDN7FY6VpRjV8T9jFYBDyQ09qp7r06fTxCfoqNYo2qUAIWYrXQvInw782kVnLh0v_lsPOWz1Gpl5sbld24_3",
      },
      rating: "4.8",
      isBestseller: false,
    },
    {
      title: "Applied Machine Learning with Python",
      description: "Build real-world ML models and deploy them to production using scikit-learn and TensorFlow.",
      category: "Data Science",
      categoryColorClass: "bg-[#10B981]/10 text-[#10B981]",
      price: "$120.00",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUhz_hL5mKrwhxY9kL7jJw8X9KuzMldymUoaMv8hLf1ox0nuuA8CtR-mzkyyeNdTM9XA9oYUK2RsUVoJ-YwZYCTruofFGuz3X3xANkUHx7Kg595kaqNSnA7F2MQgByYjDTqZ34-t8cid_qgWBrDazo6jC54_hA67CA5GLaaQHdJofrlXisg00P9_4LhKcYddr3GIZQrEo8ExuW8pe2G5twMdpQbND8-alskYidCtXUHZroRQkmVC6DbBfL7TUwiXdqt-ky6xqGklf6",
      instructor: {
        name: "Dr. Wei Chen",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_TT7B6_s-mlZB65y_DsJNonloAeI70XIGEp0h82imoi1tC-sMx0mGg8e1faHYpEr-hx-aEFOfaekjlbbmCVEPwqR9as2R80ngXKs7XQcwKwy8AKOBT76gAJYau1WeCuLR_YR8W4Jd8GsbiZaZ1QVF5ZfoyVP51U9QQY9UnJVXDXIWOgOsXQlvWhdEvdBJMOtvihclLZjs5Lg9tRf2-czBKriDfZecQWIv--8Db_wh_ZtcupGbYKk0IKTxSNN5Kw4-lorSYqI_c8El",
      },
      rating: "4.9",
      isBestseller: false,
    },
  ];

  return (
    <section className="section-spacing px-4 md:px-margin-desktop bg-surface-container-lowest" id="courses">
      <div className="max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-10 mb-16 md:mb-20">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl md:text-headline-lg text-white mb-4 md:mb-6 font-bold tracking-tight">
              Featured Courses
            </h2>
            <p className="font-sans text-base md:text-lg text-on-surface-variant">
              Curated selections from world-renowned instructors designed to accelerate your career growth.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <button className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center text-white hover:bg-white/5 transition-all cursor-pointer">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center text-white hover:bg-white/5 transition-all cursor-pointer">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {courses.map((course, i) => (
            <div key={i} className="glass-card rounded-[24px] overflow-hidden flex flex-col group p-4">
              <div className="aspect-video rounded-2xl overflow-hidden relative mb-6">
                <div className="relative w-full h-full">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                {course.isBestseller && (
                  <div className="absolute top-4 left-4 glass-panel border-white/10 px-3 py-1.5 rounded-full flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-primary fill-primary animate-pulse" />
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest">
                      Bestseller
                    </span>
                  </div>
                )}
              </div>
              <div className="px-2 flex flex-col flex-1 pb-4">
                <div className="flex justify-between items-center mb-4">
                  <span className={`text-[11px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 rounded-md ${course.categoryColorClass}`}>
                    {course.category}
                  </span>
                  <span className="text-xl font-bold text-white">{course.price}</span>
                </div>
                <h3 className="text-xl md:text-2xl text-white font-bold mb-3 leading-tight group-hover:text-primary transition-colors">
                  {course.title}
                </h3>
                <p className="text-on-surface-variant text-sm md:text-base mb-8 line-clamp-2">
                  {course.description}
                </p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/10 shrink-0">
                      <Image
                        src={course.instructor.avatar}
                        alt={course.instructor.name}
                        fill
                        className="object-cover"
                        sizes="36px"
                      />
                    </div>
                    <span className="text-sm font-medium text-white/80">{course.instructor.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
                    <span className="text-sm font-bold text-white">{course.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
