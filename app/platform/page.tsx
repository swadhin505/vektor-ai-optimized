import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd, SITE_URL, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "The Vektor platform provides evaluation pipelines, distributed tracing, and long-term memory for AI agents in production.",
  alternates: { canonical: "/platform" },
};

const platformItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${SITE_URL}/platform#products`,
  name: "Vektor Platform Products",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: { "@id": `${SITE_URL}/platform/evaluations`, name: "Vektor Evaluations" },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: { "@id": `${SITE_URL}/platform/tracing`, name: "Vektor Tracing" },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: { "@id": `${SITE_URL}/platform/memory`, name: "Vektor Memory" },
    },
  ],
};

const products = [
  {
    name: "Evaluations",
    slug: "evaluations",
    tagline: "Automated quality gates for every agent release",
    description:
      "Define custom scorers, run LLM-as-judge evaluations, and integrate pass/fail checks into your CI pipeline. Supports chain-of-thought scoring, tool-call validation, and behavioral regression detection.",
    tags: ["LLM-as-judge", "Regression detection", "CI integration"],
    metric: { value: "98.7%", label: "eval accuracy" },
    capabilities: [
      "40+ pre-built scorers covering safety, faithfulness, and tone",
      "Custom rubrics via natural language or Python",
      "Per-trace, per-deploy, and shadow eval modes",
      "Pass/fail blocking gates wired into GitHub, GitLab, and Buildkite",
    ],
  },
  {
    name: "Tracing",
    slug: "tracing",
    tagline: "Full-span observability from input to output",
    description:
      "Auto-instrument agents built on any framework. Capture LLM calls, retrieval steps, tool invocations, and memory operations. Reconstruct full execution DAGs in the dashboard.",
    tags: ["OpenTelemetry", "LangChain", "LlamaIndex", "CrewAI"],
    metric: { value: "<2ms", label: "trace overhead" },
    capabilities: [
      "Zero-config auto-instrumentation across 12 popular frameworks",
      "DAG visualization with token, latency, and cost overlays",
      "Replay any span with a swapped model or prompt",
      "Native OpenTelemetry export to Datadog, Honeycomb, and S3",
    ],
  },
  {
    name: "Memory",
    slug: "memory",
    tagline: "Persistent context that agents actually remember",
    description:
      "Give agents episodic, semantic, and procedural memory stores. Vektor handles chunking, embedding, retrieval scoring, and selective compression so your agent stays on task.",
    tags: ["Episodic", "Semantic", "Procedural", "RAG-compatible"],
    metric: { value: "3×", label: "context retention" },
    capabilities: [
      "Three first-class stores: episodic, semantic, procedural",
      "Automatic chunking, embedding, and re-ranking",
      "Selective compression preserves salient facts over 100k+ turns",
      "Drop-in compatible with Pinecone, Weaviate, and pgvector",
    ],
  },
];

const useCases = [
  {
    title: "Customer support agents",
    body: "Block regressions in tone and policy adherence before they reach end users. Replay every escalation with a different model in one click.",
    metric: "62% lower escalation rate",
  },
  {
    title: "Coding & dev-tools agents",
    body: "Score generated diffs against test suites, lint rules, and reviewer rubrics. Catch silent capability drops when you swap model versions.",
    metric: "4.1× faster release cadence",
  },
  {
    title: "Sales & GTM agents",
    body: "Audit outbound copy, qualification logic, and CRM writes. Pair every trace with the eventual booked-meeting outcome.",
    metric: "2.3× pipeline per SDR-hour",
  },
  {
    title: "Internal research copilots",
    body: "Long-horizon memory across thousands of documents, with citation-aware retrieval that survives context window resets.",
    metric: "94% citation precision",
  },
];

const platformMetrics = [
  { value: "1.4B+", label: "Traces ingested last quarter" },
  { value: "200+", label: "Enterprise teams in production" },
  { value: "99.99%", label: "Control plane uptime, T12M" },
  { value: "SOC 2 II", label: "Audited, with HIPAA add-on" },
];

const faq = [
  {
    q: "Do I need to rewrite my agent to use Vektor?",
    a: "No. Vektor wraps any function — pure Python, LangChain, LlamaIndex, CrewAI, AutoGen, plain OpenAI/Anthropic SDK calls. Three lines of SDK code instrument an existing agent.",
  },
  {
    q: "How does pricing work?",
    a: "Free up to 50,000 traces per month. Above that, pay per ingested span with volume discounts. Evaluations and Memory are priced separately so you only pay for what you use.",
  },
  {
    q: "Where is my data stored?",
    a: "US, EU, and APAC regions. Bring-your-own-bucket is available on the Enterprise plan, including S3 and GCS. Spans never leave your selected region.",
  },
  {
    q: "Can Vektor run on-prem or in a VPC?",
    a: "Yes. We ship a single-binary control plane plus a Helm chart for the data plane. Air-gapped installs are supported for design-partner enterprise customers.",
  },
];

export default function PlatformPage() {
  return (
    <div className="pt-24 min-h-screen">
      <JsonLd id="ld-itemlist" data={platformItemListSchema} />
      <JsonLd
        id="ld-breadcrumb"
        data={breadcrumbSchema([
          { name: "Vektor", url: SITE_URL },
          { name: "Platform", url: `${SITE_URL}/platform` },
        ])}
      />
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="section-label mb-4">Platform</div>
        <h1 className="heading-xl text-foreground mb-6 max-w-2xl">
          The full-stack layer for production agents
        </h1>
        <p className="body-lg max-w-2xl mb-12">
          Vektor provides every primitive your team needs to evaluate, observe, and scale AI agents — from prototype to billions of interactions.
        </p>

        {/* Quick links */}
        <div className="flex flex-wrap gap-2 mb-20">
          {products.map((p) => (
            <Link key={p.slug} href={`/platform/${p.slug}`} className="tag hover:border-accent/30 hover:text-foreground transition-colors">
              {p.name} →
            </Link>
          ))}
        </div>

        {/* Product cards */}
        <div className="space-y-5">
          {products.map((product, i) => (
            <Link
              key={product.slug}
              href={`/platform/${product.slug}`}
              className="card-base card-hover group flex flex-col md:flex-row gap-8 p-8 block"
            >
              <div className="md:w-16 flex-shrink-0">
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h2 className="heading-md text-foreground mb-1">{product.name}</h2>
                    <p className="text-sm font-mono text-accent">{product.tagline}</p>
                  </div>
                  <div className="metric-badge flex-shrink-0 hidden sm:flex">
                    <span className="font-bold">{product.metric.value}</span>
                    <span className="opacity-70">{product.metric.label}</span>
                  </div>
                </div>
                <p className="body-md max-w-2xl mb-5">{product.description}</p>
                <ul className="space-y-1.5 mb-5 max-w-2xl">
                  {product.capabilities.map((cap) => (
                    <li key={cap} className="flex gap-2 text-sm text-foreground-dim">
                      <span className="text-accent flex-shrink-0">→</span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="hidden md:flex items-center text-muted group-hover:text-accent transition-colors">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M4 10H16M11 5L16 10L11 15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Platform metrics */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4">
          {platformMetrics.map((m) => (
            <div key={m.label} className="card-base p-6">
              <div className="font-display text-2xl font-800 text-foreground mb-1">
                {m.value}
              </div>
              <div className="text-xs font-mono text-muted leading-relaxed">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Use cases */}
        <div className="mt-24">
          <div className="section-label mb-4">Use cases</div>
          <h2 className="heading-md text-foreground mb-10 max-w-2xl">
            What teams build on Vektor
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {useCases.map((u) => (
              <div key={u.title} className="card-base card-hover p-6">
                <h3 className="font-display font-bold text-foreground mb-2">
                  {u.title}
                </h3>
                <p className="text-sm text-foreground-dim leading-relaxed mb-4">
                  {u.body}
                </p>
                <span className="metric-badge">
                  <span className="font-bold">{u.metric}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Integration logos section */}
        <div className="mt-24 card-base p-8">
          <div className="section-label mb-6">Integrations</div>
          <p className="body-md max-w-2xl mb-6">
            Vektor speaks OpenTelemetry, so anything that emits OTLP works out of the box.
            We ship first-class SDKs and zero-config tracers for the frameworks below.
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {[
              "LangChain",
              "LlamaIndex",
              "CrewAI",
              "AutoGen",
              "Vercel AI",
              "OpenAI",
              "Anthropic",
              "Gemini",
              "Mistral",
              "Pinecone",
              "Weaviate",
              "pgvector",
            ].map((name) => (
              <div
                key={name}
                className="h-12 rounded-lg border border-border bg-surface-2 flex items-center justify-center"
              >
                <span className="text-xs font-mono text-muted">{name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-24">
          <div className="section-label mb-4">FAQ</div>
          <h2 className="heading-md text-foreground mb-10 max-w-2xl">
            Common questions before you start
          </h2>
          <div className="space-y-4">
            {faq.map((item) => (
              <div key={item.q} className="card-base p-6">
                <h3 className="font-display font-bold text-foreground mb-2">
                  {item.q}
                </h3>
                <p className="text-sm text-foreground-dim leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA strip */}
        <div className="mt-24 card-base p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-foreground text-lg mb-1">
              Ship agents your CTO would deploy on a Friday
            </h3>
            <p className="text-sm text-foreground-dim">
              Free tier up to 50K traces / month. No credit card. SOC 2 Type II audited.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link href="/platform/evaluations" className="btn-ghost text-sm">
              See Evaluations →
            </Link>
            <Link href="/" className="btn-primary text-sm">
              Start for free
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
