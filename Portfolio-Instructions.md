# Portfolio Website — Ted (AI Engineer)

Build a clean, minimal portfolio website for an AI Engineer. Deploy-ready for Vercel.

---

## Tech Stack
- Next.js 15 (App Router)
- Tailwind CSS
- TypeScript
- Font: Syne (Google Fonts) — used for everything

---

## Design Direction
- Clean, minimal, white background (`#fafaf9` stone-50)
- Typography-driven — big headline on hero, lots of whitespace
- Vibe: Vercel / Linear / Anthropic — confident, modern, no fluff
- Color palette: stone (warm grays), near-black for text, no bright accent colors
- Subtle animations: fade-up on page load (staggered), hover transitions
- Mobile responsive

---

## Pages & Sections

### Single page (/) with these sections in order:
1. Nav
2. Hero
3. Metrics
4. Projects
5. Stack
6. About
7. Footer

---

## Section Details

### Nav
- Fixed, scroll-aware (adds backdrop-blur + border on scroll)
- Left: "Ted" (logo/name)
- Right links: Work · About · GitHub · Contact (Contact is a pill button)
- GitHub links to: https://github.com/zlvnt
- Contact links to: mailto:tzelvtz04@gmail.com

### Hero
- Label (small, uppercase, tracked): "AI Engineer · Bandung, Indonesia"
- Big headline (5xl–7xl, font-semibold):
  "Building AI systems
  that work in the real world."
  — Second line in muted color (stone-400)
- Subtext: "I turn LLMs into practical systems — customer service automation, RAG pipelines, and agentic architectures built for production, not demos."
- Two CTAs: "View Work" (pill button, dark) + "github.com/zlvnt →" (ghost link)
- Staggered fade-up animations

### Metrics
- Full-width band, border top+bottom
- 4 stats in a row (2x2 on mobile):
  - 82.8% — Retrieval precision
  - 95% — Recall
  - 3% — Failure rate (from 30%)
  - 20+ — Experiments run
- Large number (3xl–4xl), small muted label below

### Projects
- Section label: "Projects" (small uppercase)
- Layout: bordered container, rows divided by lines
- Each row: project name + tag pill on left, "+" toggle on right
- Clicking a row expands an inline detail panel (no separate page needed)

**Project data:**

#### z3-Agent
- Tag: AI Agent
- Tagline: AI-powered customer service agent for Telegram
- Problem: Customer service bots fail in the real world — they either answer everything poorly or escalate everything unnecessarily. The challenge was building a system that knows what it knows, and hands off when it doesn't.
- Approach: Built a Unified Processor that handles routing, query reformulation, and escalation detection in a single LLM call, minimizing latency. Layered a RAG pipeline with FAISS vector search and BGE cross-encoder reranking, gated by a confidence-scoring quality gate (proceed / proceed_with_flag / escalate). HITL ticketing and a full web admin panel complete the system.
- Results:
  - Dual agent mode: casual social replies vs full CS with RAG + escalation
  - Quality gate with three confidence levels — reducing unnecessary escalations
  - Auto-ticketing on escalation with CS group notification via Telegram
  - Full admin panel: chat testing, RAG debugger, ticket management, monitoring
  - Railway-ready Docker deployment with PostgreSQL/SQLite auto-detection
- Stack: Python, FastAPI, LangChain, Gemini 2.5 Flash, FAISS, BGE Reranker, Next.js, PostgreSQL, Docker
- GitHub: https://github.com/zlvnt/z3-Agent
- Architecture (show in dark code block):
```
User Message
  │
  ▼
Unified Processor (Gemini 2.5 Flash)
  ├─ routing: direct | docs
  ├─ reformulated_query
  └─ escalate: true/false
      │
      ├─ [direct] ──────────────────▶ Reply Generation
      │
      └─ [docs] ──▶ FAISS ──▶ BGE Reranker ──▶ Quality Gate
                                                    │
                                      [proceed] ◀───┤
                                [proceed_with_flag] ◀┤
                                        [escalate] ◀─┘
                                            │
                              ├─ User: "connecting you with CS"
                              ├─ CS Group: Telegram notification
                              └─ Ticket: auto-created in DB
```

#### RAG Observatory
- Tag: Research
- Tagline: Systematic RAG optimization for Indonesian e-commerce
- Problem: Most RAG implementations are built on intuition and defaults. For Indonesian e-commerce customer service, these defaults don't hold. Failure rate was at 30% and it wasn't obvious why.
- Approach: Ran 20+ controlled experiments with systematic ablation studies — chunking strategies, embedding models, retrieval parameters, reranking approaches, and prompt structures. Each experiment was logged, measured, and compared against a baseline.
- Results:
  - 82.8% precision — up from baseline
  - 95% recall across evaluation set
  - Failure rate reduced from 30% to 3%
  - 20+ experiments with full ablation logs
  - Cross-encoder reranking identified as highest-ROI optimization
- Stack: Python, LangChain, sentence-transformers, FAISS, BGE Reranker, Pandas, Jupyter
- GitHub: https://github.com/zlvnt/rag-observatory

#### Agentic RAG
- Tag: RAG
- Tagline: Query intelligence layer over base RAG
- Problem: Base RAG pipelines treat every query the same. Real user queries are messy: typos, ambiguity, implicit context, multi-intent. A retriever optimized for clean queries performs poorly on real-world inputs.
- Approach: Added a query intelligence layer — intent classification, automatic query reformulation, and dynamic retrieval strategy selection. The agent decides whether to retrieve once, decompose into sub-queries, or answer directly from context.
- Results:
  - Response quality improved from 58.7% to 78.6% (+34%)
  - Failure rate reduced from 30% to 3%
  - Query reformulation alone accounted for ~12% quality improvement
  - Sub-query decomposition handled previously unanswerable complex queries
- Stack: Python, LangChain, FAISS, FastAPI, sentence-transformers
- GitHub: https://github.com/zlvnt/z3-agentic-rag

### Stack
- One line: label "Stack" (small uppercase) + pills of tech tags
- Tags: Python · LangChain · RAG Systems · AI Agents · LLM Applications · FastAPI · FAISS · sentence-transformers · Docker · PostgreSQL · Next.js

### About
- Section label: "About"
- Left: 2–3 paragraphs (the about me copy below)
- Right: 4 principle bullets with title + short desc

**About copy:**
"I build AI systems for customer service automation and information retrieval. My approach is hands-on: systematic experimentation, clean architecture, and production-ready implementations that hold up outside of demo environments.

My work is research-backed: optimizing how AI retrieves and answers questions, I've reached 82.8% precision and cut failure rates from 30% to 3%.

I work at the application layer, turning LLMs into practical systems built for real-world use."

**Principles:**
- Research-backed — Every decision is measured. 20+ experiments to move a metric — that's normal.
- Production-ready — No demo code. Systems that hold up outside controlled environments.
- Clean architecture — Modular, readable, maintainable. Code you can hand off.
- Domain-specific — Specialized in customer service automation and information retrieval.

### Footer
- Left: "Let's work together." + "Available for freelance projects on Upwork."
- Right: "Send an email" button (mailto:tzelvtz04@gmail.com) + "GitHub" ghost button
- Bottom bar: "Ted · AI Engineer · Bandung, Indonesia" + year

---

## File Structure
```
app/
  layout.tsx        (metadata, font)
  page.tsx          (imports all sections)
  globals.css       (Syne font import, base styles, keyframes)
components/
  Nav.tsx
  Hero.tsx
  Metrics.tsx
  Projects.tsx      (client component, expandable rows)
  Stack.tsx
  About.tsx
  Footer.tsx
data/
  projects.ts       (all project data as typed objects)
```

---

## Notes
- Keep all project content in `data/projects.ts` so it's easy to edit
- Projects section is a client component (uses useState for expand/collapse)
- Nav is a client component (uses useState for scroll detection)
- Everything else is server components
- No external UI libraries — pure Tailwind
- Vercel deploy: just push to GitHub, import in Vercel, done