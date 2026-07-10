"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface AuthProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "login" | "signup";
}

export default function Auth({
  isOpen,
  onClose,
  initialTab = "login",
}: AuthProps) {
  const [activeTab, setActiveTab] = useState<"login" | "signup">(initialTab);

  // Sync state if initialTab changes while opening
  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  return (
    <>
      <div className="flex gap-8 mb-8 border-b border-white/10">
        <button
          className={`font-heading text-sm font-medium pb-4 transition-all duration-200 border-b-2 ${
            activeTab === "login"
              ? "text-primary border-primary"
              : "text-on-surface-variant hover:text-primary border-transparent"
          }`}
          onClick={() => setActiveTab("login")}
        >
          Login
        </button>
        <button
          className={`font-heading text-sm font-medium pb-4 transition-all duration-200 border-b-2 ${
            activeTab === "signup"
              ? "text-primary border-primary"
              : "text-on-surface-variant hover:text-primary border-transparent"
          }`}
          onClick={() => setActiveTab("signup")}
        >
          Sign Up
        </button>
      </div>

      <DialogTitle className="sr-only">
        {activeTab === "login"
          ? "Login to Lumina"
          : "Create your Lumina account"}
      </DialogTitle>
      <DialogDescription className="sr-only">
        Access your courses or register for a new account.
      </DialogDescription>

      {activeTab === "login" ? (
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="flex flex-col gap-2">
            <label className="font-heading text-xs font-semibold text-on-surface-variant/80 uppercase tracking-wider">
              Email Address
            </label>
            <input
              className="bg-surface-container-lowest text-on-surface rounded-xl px-5 py-3.5 border border-white/5 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all outline-none"
              placeholder="Enter your email"
              type="email"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-heading text-xs font-semibold text-on-surface-variant/80 uppercase tracking-wider">
              Password
            </label>
            <input
              className="bg-surface-container-lowest text-on-surface rounded-xl px-5 py-3.5 border border-white/5 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all outline-none"
              placeholder="••••••••"
              type="password"
              required
            />
          </div>
          <button
            className="mt-4 primary-gradient text-white font-heading font-medium py-4 rounded-xl hover:brightness-110 transition-all cta-shadow active:scale-98"
            type="submit"
          >
            Login to Lumina
          </button>
        </form>
      ) : (
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="flex flex-col gap-2">
            <label className="font-heading text-xs font-semibold text-on-surface-variant/80 uppercase tracking-wider">
              Full Name
            </label>
            <input
              className="bg-surface-container-lowest text-on-surface rounded-xl px-5 py-3.5 border border-white/5 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all outline-none"
              placeholder="Jane Doe"
              type="text"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-heading text-xs font-semibold text-on-surface-variant/80 uppercase tracking-wider">
              Email
            </label>
            <input
              className="bg-surface-container-lowest text-on-surface rounded-xl px-5 py-3.5 border border-white/5 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all outline-none"
              placeholder="jane@example.com"
              type="email"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-heading text-xs font-semibold text-on-surface-variant/80 uppercase tracking-wider">
              Password
            </label>
            <input
              className="bg-surface-container-lowest text-on-surface rounded-xl px-5 py-3.5 border border-white/5 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all outline-none"
              placeholder="Create a password"
              type="password"
              required
            />
          </div>
          <button
            className="mt-4 primary-gradient text-white font-heading font-medium py-4 rounded-xl hover:brightness-110 transition-all cta-shadow active:scale-98"
            type="submit"
          >
            Create Account
          </button>
        </form>
      )}
    </>
  );
}
