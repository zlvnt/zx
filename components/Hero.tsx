export default function Hero() {
  return (
    <section className="pt-36 pb-20 px-6 max-w-5xl mx-auto">
      <p className="animate-fade-up text-xs text-stone-400 tracking-widest uppercase mb-6">
        AI Engineer · Bandung, Indonesia
      </p>
      <h1
        className="animate-fade-up animate-delay-100 text-5xl md:text-7xl font-bold text-stone-900 leading-[1.05] tracking-tight mb-7"
        style={{ maxWidth: "820px" }}
      >
        Building AI systems
        <br />
        <span className="text-stone-500">that work in the real world.</span>
      </h1>
      <p
        className="animate-fade-up animate-delay-200 text-base md:text-lg text-stone-500 leading-relaxed mb-10"
        style={{ maxWidth: "520px" }}
      >
        I turn LLMs into practical systems — customer service automation, RAG
        pipelines, and agentic architectures built for production, not demos.
      </p>
      <div className="animate-fade-up animate-delay-300 flex items-center gap-6">
        <a
          href="#work"
          className="bg-stone-900 text-stone-50 text-sm font-medium px-6 py-3 rounded-full hover:bg-stone-700 transition-colors"
        >
          View Work
        </a>
        <a
          href="https://github.com/zlvnt"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-stone-500 hover:text-stone-900 transition-colors flex items-center gap-1.5"
        >
          github.com/zlvnt
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
