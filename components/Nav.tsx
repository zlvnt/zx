"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;

      // Check if scrolled past threshold
      setScrolled(currentScrollY > 20);

      // Hide/show based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down & past 100px
        setHidden(true);
      } else {
        // Scrolling up
        setHidden(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-stone-50/90 backdrop-blur-md border-b border-stone-200"
          : "bg-transparent"
      } ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-semibold text-stone-900 tracking-tight"
        >
          Ted
        </Link>
        <div className="flex items-center gap-8">
          <a
            href="#work"
            className="text-sm text-stone-500 hover:text-stone-900 transition-colors"
          >
            Work
          </a>
          <a
            href="#about"
            className="text-sm text-stone-500 hover:text-stone-900 transition-colors"
          >
            About
          </a>
          <a
            href="https://github.com/zlvnt"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-stone-500 hover:text-stone-900 transition-colors"
          >
            GitHub
          </a>
          <a
            href="mailto:tzelvtz04@gmail.com"
            className="text-sm bg-stone-900 text-stone-50 px-4 py-1.5 rounded-full hover:bg-stone-700 transition-colors"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
