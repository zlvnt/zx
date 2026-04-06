"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const principles = [
  {
    title: "Research-backed",
    desc: "Every decision is measured. 20+ experiments to move a metric — that's normal.",
  },
  {
    title: "Production-ready",
    desc: "No demo code. Systems that hold up outside controlled environments.",
  },
  {
    title: "Clean architecture",
    desc: "Modular, readable, maintainable. Code you can hand off.",
  },
  {
    title: "Domain-specific",
    desc: "Specialized in customer service automation and information retrieval.",
  },
];

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" ref={ref} className="pt-24 pb-6 px-6 max-w-5xl mx-auto">
      <p className="text-xs text-stone-400 tracking-widest uppercase mb-10">
        About
      </p>

      <div
        className={`grid md:grid-cols-2 gap-16 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div>
          <p className="text-lg text-stone-700 leading-relaxed mb-5">
            I build AI systems for customer service automation and information
            retrieval. My approach is hands-on: systematic experimentation,
            clean architecture, and production-ready implementations that hold up
            outside of demo environments.
          </p>
          <p className="text-base text-stone-500 leading-relaxed mb-5">
            My work is research-backed: optimizing how AI retrieves and answers
            questions, I&apos;ve reached 82.8% precision and cut failure rates
            from 30% to 3%.
          </p>
          <p className="text-base text-stone-500 leading-relaxed">
            I work at the application layer, turning LLMs into practical systems
            built for real-world use.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {principles.map((p) => (
            <div key={p.title} className="flex gap-4">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-stone-300 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-stone-800 mb-1">{p.title}</p>
                <p className="text-sm text-stone-500 leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
