import Link from "next/link";
import type { Metadata } from "next";
import {
  JsonLd,
  SITE_URL,
  breadcrumbSchema,
  softwareApplicationSchema,
} from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/platform/memory`;

export const metadata: Metadata = {
  title: "Memory",
  description:
    "Persistent, structured memory for AI agents. Vektor handles episodic, semantic, and procedural memory stores with automatic compression.",
  alternates: { canonical: "/platform/memory" },
};

const productSchema = softwareApplicationSchema({
  url: PAGE_URL,
  name: "Vektor Memory",
  description:
    "Three-tier memory system for AI agents — episodic, semantic, and procedural stores with selective compression and optimistic locking. Memory v2 released January 2025.",
  featureList: [
    "Episodic, semantic, and procedural stores",
    "Selective rolling compression with salience weighting",
    "Optimistic locking for shared cross-agent memory",
    "Independent retrieval ranking per store",
    "Trace-view collision surfacing",
  ],
});

const memoryTypes = [
  {
    name: "Episodic",
    description:
      "Time-stamped records of past interactions. Agents recall what happened in specific sessions or with specific users.",
    example: "Last week you asked about refund policy for order #8821...",
  },
  {
    name: "Semantic",
    description:
      "Knowledge about the world, products, and facts. Stored as vector embeddings; retrieved by relevance.",
    example: "Product X has a 30-day return window. It is compatible with...",
  },
  {
    name: "Procedural",
    description:
      "How-to knowledge and learned workflows. Agents internalize successful resolution patterns over time.",
    example: "When the customer mentions shipping delay, first check...",
  },
];

export default function MemoryPage() {
  return (
    <div className="pt-24 min-h-screen">
      <JsonLd id="ld-softwareapp" data={productSchema} />
      <JsonLd
        id="ld-breadcrumb"
        data={breadcrumbSchema([
          { name: "Vektor", url: SITE_URL },
          { name: "Platform", url: `${SITE_URL}/platform` },
          { name: "Memory", url: PAGE_URL },
        ])}
      />
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-muted mb-10">
          <Link href="/platform" className="hover:text-accent transition-colors">Platform</Link>
          <span>/</span>
          <span className="text-foreground-dim">Memory</span>
        </div>

        <div className="section-label mb-4">Memory</div>
        <h1 className="heading-xl text-foreground mb-6 max-w-2xl">
          Agents that actually remember
        </h1>
        <p className="body-lg max-w-2xl mb-8">
          Vektor Memory v2 provides production-ready storage for long-horizon
          agent tasks. Handle multi-session context, user preferences, and
          accumulated knowledge — without managing vector DBs yourself.
        </p>

        <div className="flex gap-3 mb-20">
          <Link href="/platform" className="btn-primary">Get started</Link>
          <Link href="/platform/tracing" className="btn-ghost">← Tracing</Link>
        </div>

        {/* Memory types */}
        <div className="section-label mb-6">Memory stores</div>
        <div className="space-y-4 mb-20">
          {memoryTypes.map((m) => (
            <div key={m.name} className="card-base card-hover p-6 flex gap-6 items-start">
              <div className="flex-shrink-0 w-24">
                <span className="tag">{m.name}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm text-foreground-dim leading-relaxed mb-3">
                  {m.description}
                </p>
                <div className="bg-background rounded-lg px-4 py-2.5 border border-border">
                  <span className="text-xs font-mono text-muted italic">&ldquo;{m.example}&rdquo;</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SDK */}
        <div className="card-base p-8 mb-10">
          <div className="section-label mb-4">SDK example</div>
          <pre className="text-xs font-mono bg-background rounded-lg p-5 overflow-x-auto border border-border">
            <code>{`import { VektorMemory } from "vektor-sdk";

const memory = new VektorMemory({
  agentId: "support-agent",
  stores: ["episodic", "semantic"],
  compression: "auto",
});

// Write
await memory.add({ type: "episodic", content: interaction });

// Read
const context = await memory.recall({
  query: "user's previous orders",
  topK: 5,
});`}</code>
          </pre>
        </div>

        <div className="flex gap-3">
          <Link href="/platform/evaluations" className="btn-ghost">← Evaluations</Link>
          <Link href="/platform" className="btn-ghost">Platform overview</Link>
        </div>
      </div>
    </div>
  );
}
