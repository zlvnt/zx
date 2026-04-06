import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ted — AI Engineer",
  description:
    "I build AI systems for customer service automation and information retrieval. RAG pipelines, agentic architectures, and LLM applications built for production.",
  openGraph: {
    title: "Ted — AI Engineer",
    description:
      "Building AI systems that work in the real world. RAG, agents, LLMs — research-backed, production-ready.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
