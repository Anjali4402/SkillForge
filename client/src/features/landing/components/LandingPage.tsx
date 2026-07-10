"use client";

import React, { useState } from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import StatsSection from "./StatsSection";
import CategoriesSection from "./CategoriesSection";
import FeaturedCourses from "./FeaturedCourses";
import LearningProcess from "./LearningProcess";
import WhyChooseUs from "./WhyChooseUs";
import InstructorsSection from "./InstructorsSection";
import TestimonialsSection from "./TestimonialsSection";
import BecomeCreatorSection from "./BecomeCreatorSection";
import FaqSection from "./FaqSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import { ModalLayout } from "@/components/layout/ModalLayout";
import Auth from "@/features/auth/Auth";

export default function LandingPage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "signup">("login");

  const handleOpenAuth = (tab: "login" | "signup") => {
    setAuthTab(tab);
    setIsAuthOpen(true);
  };

  const handleCloseAuth = () => {
    setIsAuthOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col">
      {/* Top Navbar */}
      <Navbar onOpenAuth={handleOpenAuth} />

      {/* Main Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection />

        {/* Statistics Banner */}
        <StatsSection />

        {/* Categories Section */}
        <CategoriesSection />

        {/* Featured Courses Carousel / Grid */}
        <FeaturedCourses />

        {/* How It Works Section */}
        <LearningProcess />

        {/* Value Proposition Section */}
        <WhyChooseUs />

        {/* Top Instructors Section */}
        <InstructorsSection />

        {/* Student Testimonials */}
        <TestimonialsSection />

        {/* Creator Guide CTA Banner */}
        <BecomeCreatorSection />

        {/* FAQ Accordions */}
        <FaqSection />

        {/* Contact Form and Information */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      <ModalLayout open={isAuthOpen} setOpen={handleCloseAuth}>
        <Auth
          isOpen={isAuthOpen}
          onClose={handleCloseAuth}
          initialTab={authTab}
        />
      </ModalLayout>
    </div>
  );
}
