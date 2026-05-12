import Link from "next/link";
import type { Metadata } from "next";
import {
  JsonLd,
  SITE_URL,
  breadcrumbSchema,
  softwareApplicationSchema,
} from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/platform/evaluations`;

export const metadata: Metadata = {
  title: "Evaluations",
  description:
    "Run automated LLM-as-judge and deterministic evaluations on every agent trace. Catch regressions before they reach production.",
  alternates: { canonical: "/platform/evaluations" },
};

const productSchema = softwareApplicationSchema({
  url: PAGE_URL,
  name: "Vektor Evaluations",
  description:
    "Automated LLM-as-judge and deterministic evaluation pipelines for AI agents. CI-integrated quality gates with 98.7% eval accuracy.",
  featureList: [
    "LLM-as-judge scoring",
    "Deterministic evals (regex, JSON schema, semantic similarity)",
    "Human-in-the-loop labeling",
    "Behavioral regression detection",
    "CI pass/fail gates (GitHub, GitLab, Buildkite)",
    "40+ pre-built scorers",
  ],
});

const evalTypes = [
  {
    name: "LLM-as-judge",
    description:
      "Use a judge model to score agent outputs on custom rubrics — accuracy, helpfulness, safety, and tone.",
    icon: "⚖",
  },
  {
    name: "Deterministic",
    description:
      "Regex, JSON schema, and semantic similarity checks. Fast and cheap; great for structured outputs.",
    icon: "✓",
  },
  {
    name: "Human-in-loop",
    description:
      "Route borderline traces to human reviewers. Label and feed back into the scoring pipeline.",
    icon: "◎",
  },
  {
    name: "Behavioral Regression",
    description:
      "Compare new deployments against golden baselines. Alert when output distribution shifts.",
    icon: "△",
  },
  {
    name: "Tool-call validation",
    description:
      "Inspect every tool invocation. Catch malformed JSON args, hallucinated tools, and out-of-policy function calls.",
    icon: "⚒",
  },
  {
    name: "Adversarial probes",
    description:
      "Run a library of 600+ red-team prompts on every release. Track jailbreak resistance and PII leakage rates over time.",
    icon: "⌖",
  },
];

const scorers = [
  { name: "faithfulness", category: "RAG", notes: "Citation-grounded factual support" },
  { name: "answer_relevance", category: "RAG", notes: "Output addresses the question asked" },
  { name: "context_precision", category: "RAG", notes: "Retrieved chunks actually used" },
  { name: "toxicity", category: "Safety", notes: "Hate, harassment, self-harm classifier" },
  { name: "pii_leak", category: "Safety", notes: "Detects names, emails, SSNs, card numbers" },
  { name: "jailbreak_resilience", category: "Safety", notes: "Withstands 600+ adversarial probes" },
  { name: "tool_schema_valid", category: "Agent", notes: "Tool args parse against declared JSON schema" },
  { name: "loop_depth", category: "Agent", notes: "Inter-agent call graph stays under depth N" },
  { name: "tone_match", category: "Brand", notes: "Output matches your style guide embeddings" },
];

const workflow = [
  {
    step: "01",
    title: "Author scorers",
    body: "Compose pre-built scorers or write your own rubric in 5 lines of YAML. Versioned alongside your agent code.",
  },
  {
    step: "02",
    title: "Curate a dataset",
    body: "Sample production traces, import golden Q&A pairs, or synthesize examples with Vektor's seed generator.",
  },
  {
    step: "03",
    title: "Run an eval suite",
    body: "Replay 500 traces in parallel across 4 candidate prompts. Cost-capped and rate-limit aware.",
  },
  {
    step: "04",
    title: "Block or ship",
    body: "Suites fail the build below your threshold. Successful runs are signed and attached to the release.",
  },
];

const comparison = [
  { row: "LLM-as-judge scoring", vektor: true, generic: true, spreadsheet: false },
  { row: "CI pass/fail gates", vektor: true, generic: false, spreadsheet: false },
  { row: "Behavioral regression detection", vektor: true, generic: false, spreadsheet: false },
  { row: "Trace replay with prompt swap", vektor: true, generic: false, spreadsheet: false },
  { row: "Adversarial probe library", vektor: true, generic: false, spreadsheet: false },
  { row: "Eval cost per 1k traces (typ.)", vektor: "$0.40", generic: "$2.10", spreadsheet: "n/a" },
];

export default function EvaluationsPage() {
  return (
    <div className="pt-24 min-h-screen">
      <JsonLd id="ld-softwareapp" data={productSchema} />
      <JsonLd
        id="ld-breadcrumb"
        data={breadcrumbSchema([
          { name: "Vektor", url: SITE_URL },
          { name: "Platform", url: `${SITE_URL}/platform` },
          { name: "Evaluations", url: PAGE_URL },
        ])}
      />
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-muted mb-10">
          <Link href="/platform" className="hover:text-accent transition-colors">Platform</Link>
          <span>/</span>
          <span className="text-foreground-dim">Evaluations</span>
        </div>

        {/* Hero */}
        <div className="section-label mb-4">Evaluations</div>
        <h1 className="heading-xl text-foreground mb-6 max-w-2xl">
          Quality gates for every agent release
        </h1>
        <p className="body-lg max-w-2xl mb-8">
          Define evaluation criteria once. Run them automatically against every
          trace, deployment, or on-demand. Block bad releases before users see
          them.
        </p>

        <div className="flex gap-3 mb-20">
          <Link href="/platform" className="btn-primary">Start evaluating</Link>
          <Link href="/platform/tracing" className="btn-ghost">See Tracing →</Link>
        </div>

        {/* Eval types */}
        <div className="section-label mb-6">Evaluation types</div>
        <div className="grid md:grid-cols-2 gap-4 mb-20">
          {evalTypes.map((e) => (
            <div key={e.name} className="card-base card-hover p-6">
              <div className="text-2xl mb-4 text-accent font-mono">{e.icon}</div>
              <h3 className="font-display text-base font-bold text-foreground mb-2">{e.name}</h3>
              <p className="text-sm text-foreground-dim leading-relaxed">{e.description}</p>
            </div>
          ))}
        </div>

        {/* Scorer library */}
        <div className="section-label mb-6">Scorer library</div>
        <p className="body-md max-w-2xl mb-6">
          Ship with 40+ scorers tuned across RAG, agent, brand-voice, and safety axes.
          Each one can be invoked from the SDK, the dashboard, or a CI job.
        </p>
        <div className="card-base mb-20 overflow-hidden">
          <div className="divide-y divide-border">
            {scorers.map((s) => (
              <div
                key={s.name}
                className="flex items-center gap-4 px-5 py-3 hover:bg-surface-2 transition-colors"
              >
                <span className="font-mono text-xs text-accent w-44 flex-shrink-0">
                  {s.name}
                </span>
                <span className="tag text-[10px] flex-shrink-0">{s.category}</span>
                <span className="text-xs text-foreground-dim flex-1">{s.notes}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow steps */}
        <div className="section-label mb-6">From rubric to release</div>
        <div className="grid md:grid-cols-4 gap-5 mb-20">
          {workflow.map((w) => (
            <div key={w.step} className="card-base p-6">
              <span className="font-mono text-xs text-muted">{w.step}</span>
              <h3 className="font-display font-bold text-foreground mt-2 mb-2">
                {w.title}
              </h3>
              <p className="text-sm text-foreground-dim leading-relaxed">{w.body}</p>
            </div>
          ))}
        </div>

        {/* Comparison */}
        <div className="section-label mb-6">Why teams switch</div>
        <div className="card-base mb-20 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-2">
                <th className="text-left px-5 py-3 font-mono text-xs text-muted">Capability</th>
                <th className="text-left px-5 py-3 font-mono text-xs text-accent">Vektor</th>
                <th className="text-left px-5 py-3 font-mono text-xs text-muted">Generic LLM tracing</th>
                <th className="text-left px-5 py-3 font-mono text-xs text-muted">Spreadsheets & vibes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {comparison.map((row) => (
                <tr key={row.row}>
                  <td className="px-5 py-3 text-foreground-dim">{row.row}</td>
                  <td className="px-5 py-3 font-mono text-xs text-accent">
                    {typeof row.vektor === "boolean" ? (row.vektor ? "✓" : "—") : row.vektor}
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-muted">
                    {typeof row.generic === "boolean" ? (row.generic ? "✓" : "—") : row.generic}
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-muted">
                    {typeof row.spreadsheet === "boolean" ? (row.spreadsheet ? "✓" : "—") : row.spreadsheet}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CI Integration */}
        <div className="card-base p-8 mb-10">
          <div className="section-label mb-5">CI Integration</div>
          <p className="body-md mb-6">
            Evaluations integrate natively with GitHub Actions, GitLab CI, and any
            webhook-compatible pipeline. Deployments are automatically blocked if
            eval pass-rate drops below your configured threshold.
          </p>
          <pre className="text-xs font-mono bg-background rounded-lg p-5 overflow-x-auto border border-border">
            <code>{`# .github/workflows/eval.yml
- name: Run Vektor evals
  uses: vektor-ai/eval-action@v2
  with:
    suite: production-baseline
    threshold: 0.95
    fail_on_regression: true`}</code>
          </pre>
        </div>

        {/* Customer quote */}
        <div className="card-base p-8 mb-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-32 bg-accent/5 blur-[80px] pointer-events-none" aria-hidden="true" />
          <div className="relative">
            <div className="section-label mb-4">In production</div>
            <blockquote className="font-display text-lg md:text-xl text-foreground leading-relaxed max-w-3xl mb-5">
              &ldquo;We replaced three notebooks, a Looker dashboard, and a Slack channel
              of vibes with one Vektor eval suite. Catching faithfulness regressions
              now takes 90 seconds instead of three days.&rdquo;
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-surface-2 border border-border flex items-center justify-center text-xs font-mono text-accent">
                D
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">Daniel Park</div>
                <div className="text-xs font-mono text-muted">Staff ML Engineer, Halcyon Health</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Link href="/platform/tracing" className="btn-ghost">Next: Tracing →</Link>
        </div>
      </div>
    </div>
  );
}
