"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const metrics = [
  { value: "1+ Years", label: "Experience in AI Engineering" },
  { value: "5+ Projects", label: "Completed & delivered" },
];

export default function Metrics() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} style={{ backgroundColor: '#fafaf7' }}>
      <div
        className={`max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-8 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {metrics.map((m, i) => (
          <div key={i}>
            <p className="text-3xl md:text-4xl font-bold text-stone-900 tracking-tight">
              {m.value}
            </p>
            <p className="text-xs text-stone-600 mt-1.5 leading-snug">{m.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
