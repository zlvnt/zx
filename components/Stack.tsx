"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const stack = [
  "Python",
  "LangChain",
  "RAG Systems",
  "AI Agents",
  "LLM Applications",
  "FastAPI",
  "FAISS",
  "sentence-transformers",
  "Docker",
  "PostgreSQL",
  "Next.js",
];

export default function Stack() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-16 px-6 max-w-5xl mx-auto">
      <div
        className={`flex flex-col md:flex-row md:items-center gap-6 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-xs text-stone-400 tracking-widest uppercase shrink-0">
          Stack
        </p>
        <div className="flex flex-wrap gap-2">
          {stack.map((s) => (
            <span
              key={s}
              className="text-sm text-stone-600 border border-stone-200 px-3 py-1.5 rounded-full bg-white hover:border-stone-400 transition-colors"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
