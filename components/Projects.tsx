"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Projects() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="work" className="py-24 px-6 max-w-5xl mx-auto">
      <p className="text-xs text-stone-400 tracking-widest uppercase mb-10">
        Projects
      </p>

      <div
        ref={ref}
        className={`border border-stone-200 rounded-2xl overflow-hidden divide-y divide-stone-200 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {projects.map((p) => {
          const isOpen = expanded === p.slug;
          return (
            <div key={p.slug} className="group">
              {/* Row header */}
              <button
                onClick={() => setExpanded(isOpen ? null : p.slug)}
                className="w-full flex items-start justify-between gap-6 px-7 py-6 text-left hover:bg-stone-100 hover:shadow-sm transition-all duration-200 cursor-pointer"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-base font-semibold text-stone-900 group-hover:text-stone-700 transition-colors">
                      {p.name}
                    </span>
                    <span className="text-xs text-stone-400 bg-stone-100 px-2.5 py-0.5 rounded-full border border-stone-200">
                      {p.tag}
                    </span>
                  </div>
                  <p className="text-sm text-stone-500 leading-relaxed">
                    {p.tagline}
                  </p>
                </div>
                <span className="shrink-0 mt-0.5 text-stone-500 text-2xl leading-none transition-all duration-200 group-hover:text-stone-900 group-hover:scale-110" style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}>
                  +
                </span>
              </button>

              {/* Expanded detail */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-7 pb-8 pt-2 border-t border-stone-100 bg-stone-50/60">
                  {/* Stack tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="text-xs text-stone-500 border border-stone-200 px-2.5 py-1 rounded-md bg-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="grid md:grid-cols-2 gap-10 mb-8">
                    {/* Problem */}
                    <div>
                      <p className="text-xs text-stone-400 uppercase tracking-widest mb-3">
                        Problem
                      </p>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {p.problem}
                      </p>
                    </div>
                    {/* Approach */}
                    <div>
                      <p className="text-xs text-stone-400 uppercase tracking-widest mb-3">
                        Approach
                      </p>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {p.approach}
                      </p>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="mb-8">
                    <p className="text-xs text-stone-400 uppercase tracking-widest mb-3">
                      Results
                    </p>
                    <ul className="space-y-2">
                      {p.results.map((r, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-stone-600">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-stone-400 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Architecture (if available) */}
                  {p.architecture && (
                    <div className="mb-8">
                      <p className="text-xs text-stone-400 uppercase tracking-widest mb-3">
                        Architecture
                      </p>
                      <div className="bg-stone-900 rounded-xl p-5 overflow-x-auto">
                        <pre className="arch-block text-stone-300 text-xs">
                          {p.architecture}
                        </pre>
                      </div>
                    </div>
                  )}

                  {/* GitHub link */}
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-stone-900 border border-stone-300 px-5 py-2.5 rounded-full hover:bg-stone-900 hover:text-stone-50 hover:border-stone-900 transition-all"
                  >
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7.5 0C3.36 0 0 3.36 0 7.5c0 3.31 2.15 6.12 5.12 7.11.37.07.51-.16.51-.36v-1.27c-2.09.46-2.53-.99-2.53-.99-.34-.86-.83-1.09-.83-1.09-.68-.46.05-.45.05-.45.75.05 1.15.77 1.15.77.67 1.14 1.75.81 2.18.62.07-.48.26-.81.47-1C4.27 11.6 2.46 10.9 2.46 7.79c0-.89.32-1.62.84-2.2-.08-.21-.37-1.04.08-2.17 0 0 .69-.22 2.25.84a7.84 7.84 0 0 1 2.04-.27c.69 0 1.39.09 2.04.27 1.56-1.06 2.25-.84 2.25-.84.45 1.13.17 1.96.08 2.17.52.58.84 1.31.84 2.2 0 3.12-1.81 3.81-3.54 4.01.28.24.53.71.53 1.43v2.12c0 .2.13.44.51.36C12.85 13.62 15 10.81 15 7.5 15 3.36 11.64 0 7.5 0z"/>
                    </svg>
                    View on GitHub
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
