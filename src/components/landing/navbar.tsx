"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";

export function Navbar() {
  const { user, isLoading } = useAuth();

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-xs">
          <img
            alt="Grex Logo"
            className="w-10 h-10 object-contain"
            src={"data:image/png;base64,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"}
          />
          <span className="font-sans text-headline-md font-bold text-primary tracking-tight">
            Grex
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-gutter">
          <a
            className="font-sans text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#features"
          >
            Features
          </a>
          <a
            className="font-sans text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#testimonials"
          >
            Testimonials
          </a>
          <a
            className="font-sans text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#pricing"
          >
            Pricing
          </a>
        </div>
        <div className="flex items-center gap-sm">
          {!isLoading && user ? (
            <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity bg-surface-container-low px-4 py-1.5 rounded-full border border-outline-variant shadow-sm">
              <img
                alt="User Avatar"
                className="w-7 h-7 rounded-full object-cover"
                src={user.profileImage || "https://i.pravatar.cc/150?img=68"}
              />
              <span className="hidden md:block font-label-md text-primary font-medium">
                Dashboard
              </span>
            </Link>
          ) : !isLoading && !user ? (
            <>
              <Link
                href="/login"
                className="hidden md:block font-sans text-label-md text-on-surface-variant hover:text-primary transition-colors px-4 py-2"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="bg-primary text-surface-dim font-sans text-label-md px-6 py-3 rounded-lg hover:bg-primary-container transition-colors shadow-sm"
              >
                Get Started for Free
              </Link>
            </>
          ) : (
            <div className="w-[150px] h-10 animate-pulse bg-surface-container-high rounded-lg"></div>
          )}
        </div>
      </div>
    </nav>
  );
}
