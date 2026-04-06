"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function CTA() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="min-h-screen px-6 flex items-center justify-center" style={{ backgroundColor: '#fafaf7' }}>
      <div
        className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h2 className="text-5xl md:text-6xl font-bold text-stone-900 mb-6 tracking-tight">
          Let&apos;s work together.
        </h2>
        <p className="text-xl text-stone-500 mb-12">
          Available for collaboration.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:tzelvtz04@gmail.com"
            className="text-base bg-stone-900 text-stone-50 px-8 py-4 rounded-full hover:bg-stone-700 transition-colors font-medium"
          >
            Send an email
          </a>
          <a
            href="https://www.upwork.com/freelancers/~01aec37b8ce68871f0?mp_source=share"
            target="_blank"
            rel="noopener noreferrer"
            className="text-base text-stone-600 hover:text-stone-900 transition-colors border border-stone-300 px-8 py-4 rounded-full hover:border-stone-500 hover:bg-white font-medium"
          >
            View Upwork profile
          </a>
        </div>
      </div>
    </section>
  );
}
