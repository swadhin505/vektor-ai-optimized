import Link from "next/link";
import type { Metadata } from "next";
import {
  JsonLd,
  SITE_URL,
  breadcrumbSchema,
  softwareApplicationSchema,
} from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/platform/tracing`;

export const metadata: Metadata = {
  title: "Tracing",
  description:
    "Full-span distributed tracing for AI agents. Capture every LLM call, tool invocation, and memory read with sub-millisecond overhead.",
  alternates: { canonical: "/platform/tracing" },
};

const productSchema = softwareApplicationSchema({
  url: PAGE_URL,
  name: "Vektor Tracing",
  description:
    "Full-span distributed tracing for AI agents. OpenTelemetry-compatible with <2ms trace overhead. Zero-config auto-instrumentation across 12 frameworks.",
  featureList: [
    "OpenTelemetry export (Datadog, Honeycomb, S3)",
    "Auto-instrumentation for LangChain, LlamaIndex, CrewAI",
    "DAG visualization with token, latency, cost overlays",
    "Span replay with swapped model or prompt",
    "<2ms trace overhead",
  ],
});

const traceFields = [
  { key: "span_id", value: "sp_8f4a2c19", type: "string" },
  { key: "agent_name", value: "support-v3.1", type: "string" },
  { key: "model", value: "gpt-4o", type: "string" },
  { key: "latency_ms", value: "342", type: "number" },
  { key: "tool_calls", value: "3", type: "number" },
  { key: "tokens_in", value: "1204", type: "number" },
  { key: "tokens_out", value: "487", type: "number" },
  { key: "eval_score", value: "0.94", type: "number" },
  { key: "memory_reads", value: "2", type: "number" },
  { key: "status", value: "success", type: "enum" },
];

export default function TracingPage() {
  return (
    <div className="pt-24 min-h-screen">
      <JsonLd id="ld-softwareapp" data={productSchema} />
      <JsonLd
        id="ld-breadcrumb"
        data={breadcrumbSchema([
          { name: "Vektor", url: SITE_URL },
          { name: "Platform", url: `${SITE_URL}/platform` },
          { name: "Tracing", url: PAGE_URL },
        ])}
      />
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-muted mb-10">
          <Link href="/platform" className="hover:text-accent transition-colors">Platform</Link>
          <span>/</span>
          <span className="text-foreground-dim">Tracing</span>
        </div>

        <div className="section-label mb-4">Tracing</div>
        <h1 className="heading-xl text-foreground mb-6 max-w-2xl">
          See exactly what your agent did
        </h1>
        <p className="body-lg max-w-2xl mb-8">
          Vektor captures every span in an agent&apos;s execution graph — from the
          initial prompt to the final response. OpenTelemetry-compatible.
          Works with every major framework.
        </p>

        <div className="flex gap-3 mb-20">
          <Link href="/platform" className="btn-primary">Start tracing</Link>
          <Link href="/platform/evaluations" className="btn-ghost">← Evaluations</Link>
        </div>

        {/* Trace schema */}
        <div className="section-label mb-5">Trace schema</div>
        <div className="card-base mb-10 overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
            <div className="w-2 h-2 rounded-full bg-green animate-pulse" />
            <span className="text-xs font-mono text-muted">Live trace · span_id: sp_8f4a2c19</span>
          </div>
          <div className="divide-y divide-border">
            {traceFields.map((field) => (
              <div key={field.key} className="flex items-center gap-4 px-5 py-3 hover:bg-surface-2 transition-colors">
                <span className="font-mono text-xs text-muted w-28 flex-shrink-0">{field.key}</span>
                <span
                  className={`font-mono text-xs flex-1 ${
                    field.type === "number"
                      ? "text-accent"
                      : field.type === "enum"
                      ? "text-green"
                      : "text-foreground-dim"
                  }`}
                >
                  {field.value}
                </span>
                <span className="tag text-[10px]">{field.type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {[
            {
              title: "Auto-instrumentation",
              body: "Zero-config wrappers for LangChain, LlamaIndex, CrewAI, and plain OpenAI calls.",
            },
            {
              title: "DAG visualization",
              body: "Visualize agent execution as an interactive directed acyclic graph in the Vektor dashboard.",
            },
            {
              title: "Replay & diff",
              body: "Replay any trace with a modified prompt or model. Diff outputs side-by-side.",
            },
          ].map((f) => (
            <div key={f.title} className="card-base p-6">
              <h3 className="font-display font-bold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-foreground-dim leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <Link href="/platform/memory" className="btn-ghost">Next: Memory →</Link>
        </div>
      </div>
    </div>
  );
}
