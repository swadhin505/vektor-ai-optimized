import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vektor — AI Agent Infrastructure",
  description:
    "Evaluate, trace, and observe every agent interaction. Vektor is the infrastructure layer for teams building reliable production AI.",
  alternates: { canonical: "/" },
};

const features = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path
          d="M9 2L16 6V12L9 16L2 12V6L9 2Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="9" cy="9" r="2" fill="currentColor" />
      </svg>
    ),
    label: "Evaluations",
    title: "Benchmark agents at every layer",
    body:
      "Run deterministic and LLM-as-judge evaluations against custom criteria. Score reasoning chains, tool calls, and final outputs.",
    href: "/platform/evaluations",
    tag: "EVALS",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path
          d="M2 9H6M12 9H16M6 9C6 7.34 7.34 6 9 6C10.66 6 12 7.34 12 9C12 10.66 10.66 12 9 12C7.34 12 6 10.66 6 9Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="2" cy="9" r="1" fill="currentColor" />
        <circle cx="16" cy="9" r="1" fill="currentColor" />
      </svg>
    ),
    label: "Tracing",
    title: "Full-span observability for agents",
    body:
      "Capture every LLM call, tool invocation, and memory read. Reconstruct agent execution paths with sub-millisecond granularity.",
    href: "/platform/tracing",
    tag: "TRACES",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="4" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 8H12M6 11H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    label: "Memory",
    title: "Persistent context for long-horizon tasks",
    body:
      "Store, retrieve, and selectively compress agent memory across sessions. Supports episodic, semantic, and procedural memory stores.",
    href: "/platform/memory",
    tag: "MEMORY",
  },
];

const stats = [
  { value: "1.4B+", label: "Traces ingested" },
  { value: "98.7%", label: "Eval accuracy" },
  { value: "<2ms", label: "Trace latency" },
  { value: "200+", label: "Enterprise teams" },
];

const workflowSteps = [
  {
    step: "01",
    title: "Instrument",
    body: "Wrap any LLM or tool call with Vektor SDK. Zero-config auto-instrumentation for LangChain, LlamaIndex, CrewAI.",
  },
  {
    step: "02",
    title: "Trace",
    body: "Every span is captured — model calls, retrieval, memory ops, tool use. Full DAG visible in the dashboard.",
  },
  {
    step: "03",
    title: "Evaluate",
    body: "Define eval suites. Run them on replayed traces. CI-integrated pass/fail gates before every deploy.",
  },
  {
    step: "04",
    title: "Iterate",
    body: "Compare runs, diff outputs, surface regressions. Ship faster with confidence backed by data.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-grid-pattern bg-grid-size opacity-100"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-hero-glow" aria-hidden="true" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Label */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/30 bg-accent-glow text-xs font-mono text-accent">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Now in GA — Agent Memory v2.0
            </div>
          </div>

          {/* Heading */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="font-display text-5xl md:text-6xl lg:text-[72px] font-800 leading-[1.05] tracking-tight text-foreground mb-6">
              Infrastructure for{" "}
              <span className="relative">
                <span className="text-accent">reliable agents</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="4"
                  viewBox="0 0 100 4"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 2 Q25 0 50 2 Q75 4 100 2"
                    stroke="#4f6ef7"
                    strokeWidth="2"
                    fill="none"
                    strokeOpacity="0.5"
                  />
                </svg>
              </span>
            </h1>
            <p className="text-lg md:text-xl text-foreground-dim max-w-2xl mx-auto leading-relaxed">
              Evaluate, trace, and observe every agent interaction at scale.
              Vektor gives your team the data layer to debug, benchmark, and ship
              production AI with confidence.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10">
            <Link href="/platform" className="btn-primary px-6 py-3 text-sm">
              Start for free
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2 7H12M8 3L12 7L8 11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link href="/platform/tracing" className="btn-ghost px-6 py-3 text-sm">
              View docs
            </Link>
          </div>

          {/* Code snippet */}
          <div className="mt-14 max-w-2xl mx-auto">
            <div className="card-base p-5">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-border-bright" />
                  <div className="w-3 h-3 rounded-full bg-border-bright" />
                  <div className="w-3 h-3 rounded-full bg-border-bright" />
                </div>
                <span className="text-xs font-mono text-muted ml-2">instrument.ts</span>
              </div>
              <pre className="text-xs font-mono leading-6 overflow-x-auto">
                <code>
                  <span className="text-muted">{"// Instrument any agent in 3 lines"}</span>
                  {"\n"}
                  <span className="text-accent">{"import"}</span>
                  <span className="text-foreground-dim">{" { vektor } "}</span>
                  <span className="text-accent">{"from"}</span>
                  <span className="text-green">{' "vektor-sdk"'}</span>
                  {"\n\n"}
                  <span className="text-foreground-dim">{"const agent = vektor."}</span>
                  <span className="text-accent">{"trace"}</span>
                  <span className="text-foreground-dim">{"(myAgent, {"}</span>
                  {"\n"}
                  <span className="text-foreground-dim">{"  name: "}</span>
                  <span className="text-green">{'"customer-support-v2"'}</span>
                  <span className="text-foreground-dim">{"  ,"}</span>
                  {"\n"}
                  <span className="text-foreground-dim">{"  eval: "}</span>
                  <span className="text-green">{"true"}</span>
                  <span className="text-foreground-dim">{"  ,"}</span>
                  {"\n"}
                  <span className="text-foreground-dim">{"  memory: "}</span>
                  <span className="text-green">{'"semantic"'}</span>
                  {"\n"}
                  <span className="text-foreground-dim">{"});"}</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl font-800 text-foreground mb-1">
                  {s.value}
                </div>
                <div className="text-sm font-mono text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-14">
            <div className="section-label mb-4">Platform</div>
            <h2 className="heading-lg text-foreground max-w-xl">
              Every layer of the agent stack
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {features.map((f) => (
              <Link
                key={f.label}
                href={f.href}
                className="card-base card-hover group p-6 block"
              >
                <div className="bg-card-glow absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-accent bg-accent-glow">
                      {f.icon}
                    </div>
                    <span className="tag">{f.tag}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-foreground-dim leading-relaxed mb-5">
                    {f.body}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-accent group-hover:gap-2.5 transition-all">
                    Explore {f.label}
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 6H10M7 3L10 6L7 9"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-14">
            <div className="section-label mb-4">How it works</div>
            <h2 className="heading-lg text-foreground max-w-xl">
              From zero to observable in minutes
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-0 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            {workflowSteps.map((step, i) => (
              <div key={step.step} className="relative p-6">
                <div
                  className="w-14 h-14 rounded-xl border border-border bg-surface flex items-center justify-center mb-5 relative z-10"
                  style={{
                    boxShadow:
                      i === 0
                        ? "0 0 0 1px rgba(79,110,247,0.3), 0 0 20px rgba(79,110,247,0.1)"
                        : undefined,
                  }}
                >
                  <span className="font-mono text-sm font-500 text-accent">{step.step}</span>
                </div>
                <h3 className="font-display text-base font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-foreground-dim leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="card-base p-8 md:p-12 text-center relative overflow-hidden">
            <div
              className="absolute inset-0 bg-grid-pattern bg-grid-size opacity-50"
              aria-hidden="true"
            />
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-accent/8 blur-[80px] rounded-full"
              aria-hidden="true"
            />
            <div className="relative">
              <blockquote className="font-display text-xl md:text-2xl font-500 text-foreground max-w-2xl mx-auto leading-relaxed mb-6">
                &quot;Vektor cut our agent debugging time by 70%. We can now catch
                prompt regressions before they hit production.&quot;
              </blockquote>
              <div className="flex items-center justify-center gap-3">
                <div className="w-8 h-8 rounded-full bg-surface-2 border border-border flex items-center justify-center text-xs font-mono text-accent">
                  S
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium text-foreground">Sarah Chen</div>
                  <div className="text-xs font-mono text-muted">Head of AI, Meridian Labs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="section-label mb-5">Get started</div>
          <h2 className="heading-lg text-foreground mb-5 max-w-xl mx-auto">
            Start tracing your agents today
          </h2>
          <p className="body-md max-w-lg mx-auto mb-10">
            Free for teams under 50K traces/month. No credit card required.
            Scales to billions of spans.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/platform" className="btn-primary px-7 py-3">
              Create free account
            </Link>
            <Link href="/company" className="btn-ghost px-7 py-3">
              Talk to founders
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
