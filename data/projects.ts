export type Project = {
  slug: string;
  name: string;
  tagline: string;
  tag: string;
  description: string;
  problem: string;
  approach: string;
  results: string[];
  stack: string[];
  github: string;
  architecture?: string;
};

export const projects: Project[] = [
  {
    slug: "z3-agent",
    name: "z3-Agent",
    tagline: "AI-powered customer service agent for Telegram",
    tag: "AI Agent",
    description:
      "A production-ready, multi-channel AI customer service system with intelligent routing, RAG-powered responses, and human-in-the-loop escalation.",
    problem:
      "Customer service bots fail in the real world — they either answer everything poorly or escalate everything unnecessarily. The challenge was building a system that knows what it knows, and hands off when it doesn't.",
    approach:
      "Built a Unified Processor that handles routing, query reformulation, and escalation detection in a single LLM call, minimizing latency. Layered a RAG pipeline with FAISS vector search and BGE cross-encoder reranking on top, gated by a confidence-scoring quality gate (proceed / proceed_with_flag / escalate). HITL ticketing and a full web admin panel complete the system.",
    results: [
      "Dual agent mode: casual social replies vs full CS with RAG + escalation",
      "Quality gate with three confidence levels — reducing unnecessary escalations",
      "Auto-ticketing on escalation with CS group notification via Telegram",
      "Full admin panel: chat testing, RAG debugger, ticket management, monitoring",
      "Railway-ready Docker deployment with PostgreSQL/SQLite auto-detection",
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangChain",
      "Gemini 2.5 Flash",
      "FAISS",
      "BGE Reranker",
      "Next.js",
      "PostgreSQL",
      "Docker",
    ],
    github: "https://github.com/zlvnt/z3-Agent",
    architecture: `User Message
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
                              └─ Ticket: auto-created in DB`,
  },
  {
    slug: "rag-observatory",
    name: "RAG Observatory",
    tagline: "Systematic RAG optimization for Indonesian e-commerce",
    tag: "Research",
    description:
      "A comprehensive evaluation framework for RAG systems, built around a research question: what actually moves the needle for retrieval quality in Indonesian e-commerce customer service?",
    problem:
      "Most RAG implementations are built on intuition and defaults — chunk size 512, top-k 5, cosine similarity. For a specific domain like Indonesian e-commerce, these defaults don't hold. The failure rate was at 30%, and it wasn't obvious why.",
    approach:
      "Ran 20+ controlled experiments with systematic ablation studies: chunking strategies, embedding models, retrieval parameters, reranking approaches, and prompt structures. Each experiment was logged, measured, and compared against a baseline.",
    results: [
      "82.8% precision — up from baseline",
      "95% recall across the evaluation set",
      "Failure rate reduced from 30% to 3%",
      "20+ experiments with full ablation logs",
      "Cross-encoder reranking identified as highest-ROI optimization",
    ],
    stack: [
      "Python",
      "LangChain",
      "sentence-transformers",
      "FAISS",
      "BGE Reranker",
      "Pandas",
      "Jupyter",
    ],
    github: "https://github.com/zlvnt/rag-observatory",
  },
  {
    slug: "agentic-rag",
    name: "Agentic RAG",
    tagline: "Query intelligence layer over base RAG",
    tag: "RAG",
    description:
      "An agentic layer that sits above a standard RAG pipeline — reformulating queries, detecting ambiguity, and routing intelligently before retrieval even begins.",
    problem:
      "Base RAG pipelines treat every query the same. Real user queries are messy: typos, ambiguity, implicit context, multi-intent. A retriever optimized for clean queries performs poorly on real-world inputs.",
    approach:
      "Added a query intelligence layer: intent classification, automatic query reformulation, and dynamic retrieval strategy selection. The agent decides whether to retrieve once, decompose into sub-queries, or answer directly from context.",
    results: [
      "Response quality improved from 58.7% to 78.6% (+34%)",
      "Failure rate reduced from 30% to 3%",
      "Query reformulation alone accounted for ~12% quality improvement",
      "Sub-query decomposition handled previously unanswerable complex queries",
    ],
    stack: ["Python", "LangChain", "FAISS", "FastAPI", "sentence-transformers"],
    github: "https://github.com/zlvnt/z3-agentic-rag",
  },
];
