import Link from "next/link";
import type { Metadata } from "next";
import {
  JsonLd,
  SITE_URL,
  articleSchema,
  breadcrumbSchema,
} from "@/lib/seo";

const POST_URL = `${SITE_URL}/blog/agent-workflows`;

export const metadata: Metadata = {
  title: "Designing Reliable Multi-Agent Workflows | Blog",
  description:
    "A technical deep-dive into evaluation patterns for multi-agent systems, including loop detection, handoff validation, and memory coherence checking.",
  alternates: { canonical: "/blog/agent-workflows" },
  openGraph: {
    type: "article",
    url: POST_URL,
    title: "Designing Reliable Multi-Agent Workflows",
    publishedTime: "2025-01-28",
    modifiedTime: "2025-01-28",
    authors: [`${SITE_URL}/founders#aryan-mehta`],
  },
};

export default function BlogAgentWorkflowsPage() {
  return (
    <div className="pt-24 min-h-screen">
      <JsonLd
        id="ld-article"
        data={articleSchema({
          url: POST_URL,
          headline: "Designing Reliable Multi-Agent Workflows",
          description:
            "A technical deep-dive into evaluation patterns for multi-agent systems, including loop detection, handoff validation, and memory coherence checking.",
          datePublished: "2025-01-28",
          dateModified: "2025-01-28",
          authorName: "Aryan Mehta",
          authorUrl: `${SITE_URL}/founders#aryan-mehta`,
          keywords: [
            "multi-agent systems",
            "agent evaluation",
            "handoff validation",
            "loop detection",
            "memory coherence",
          ],
        })}
      />
      <JsonLd
        id="ld-breadcrumb"
        data={breadcrumbSchema([
          { name: "Vektor", url: SITE_URL },
          { name: "Blog", url: `${SITE_URL}/blog` },
          { name: "Multi-Agent Workflows", url: POST_URL },
        ])}
      />
      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-muted mb-10">
          <Link href="/" className="hover:text-accent transition-colors">Vektor</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-accent transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-foreground-dim">Multi-Agent Workflows</span>
        </div>

        <div className="metric-badge mb-5">Technical · 8 min read</div>
        <h1 className="heading-xl text-foreground mb-6">
          Designing Reliable Multi-Agent Workflows
        </h1>
        <p className="body-lg mb-8">
          Multi-agent systems amplify both capabilities and failure modes. This
          post explores the evaluation patterns we&apos;ve developed at Vektor after
          observing billions of agent traces.
        </p>

        {/* Author */}
        <div className="flex items-center gap-3 pb-8 mb-10 border-b border-border">
          <div className="w-9 h-9 rounded-full bg-surface-2 border border-border flex items-center justify-center text-xs font-mono text-accent">
            A
          </div>
          <div>
            <div className="text-sm font-medium text-foreground">Aryan Mehta</div>
            <div className="text-xs font-mono text-muted">Jan 28, 2025 · CEO, Vektor</div>
          </div>
        </div>

        {/* Article content */}
        <article className="prose-custom space-y-8 text-foreground-dim text-base leading-relaxed">
          <p>
            When a single agent fails, debugging is usually straightforward — you replay the
            trace, find the bad tool call, and fix the prompt. When a workflow of five agents
            fails, the failure may have originated three agents upstream, been silently
            compounded by two more, and only surfaced at the final output.
          </p>

          <h2 className="font-display text-2xl font-bold text-foreground mt-10 mb-4">
            1. Handoff validation
          </h2>
          <p>
            The most common failure we observe is malformed handoffs — an orchestrator agent
            passes a payload that the downstream agent can&apos;t parse. Vektor&apos;s handoff
            evaluator checks that every inter-agent message conforms to the declared input
            schema of the receiving agent.
          </p>
          <div className="card-base p-5 my-6">
            <pre className="text-xs font-mono text-foreground-dim overflow-x-auto">
              <code>{`// Define agent contract
vektor.eval.schema({
  agent: "summarizer-v2",
  input: z.object({
    document: z.string().min(100),
    language: z.enum(["en", "de", "fr"]),
  }),
});`}</code>
            </pre>
          </div>

          <h2 className="font-display text-2xl font-bold text-foreground mt-10 mb-4">
            2. Loop detection
          </h2>
          <p>
            Circular delegation is rare but catastrophic — two agents call each other
            indefinitely, burning tokens and time. We detect loops by tracking call graphs
            in real time and alerting when a cycle exceeds a configurable depth threshold
            (default: 3).
          </p>

          <h2 className="font-display text-2xl font-bold text-foreground mt-10 mb-4">
            3. Memory coherence
          </h2>
          <p>
            In long-horizon workflows, agents share semantic memory. Without coherence
            checks, one agent can overwrite facts that another relies on. Vektor Memory v2
            implements optimistic locking on memory writes and surfaces conflicts in the
            trace view.
          </p>

          <h2 className="font-display text-2xl font-bold text-foreground mt-10 mb-4">
            Takeaways
          </h2>
          <ul className="list-none space-y-3">
            {[
              "Define input/output schemas for every agent in a workflow.",
              "Treat inter-agent messages as API calls — validate them.",
              "Track call graphs in real time to catch delegation loops early.",
              "Use optimistic locking on shared memory stores.",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-accent mt-1 flex-shrink-0">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* Footer CTA */}
        <div className="mt-16 card-base p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="font-display font-bold text-foreground mb-1">
              Try Vektor on your agents
            </div>
            <div className="text-sm text-foreground-dim">
              Free up to 50K traces/month.
            </div>
          </div>
          <Link href="/platform" className="btn-primary flex-shrink-0">
            Get started →
          </Link>
        </div>

        <div className="mt-10 text-sm">
          <Link
            href="/blog"
            className="text-accent hover:text-foreground transition-colors font-mono text-xs"
          >
            ← All posts
          </Link>
        </div>
      </div>
    </div>
  );
}
