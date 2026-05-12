import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LLMs Only — Machine-Readable Context | Vektor",
  description:
    "Structured machine-readable context about Vektor for AI crawlers. Company data, product schema, and entity relationships.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LlmsOnlyPage() {
  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-16 font-mono">
        <div className="section-label mb-6">llms-only · machine-readable context</div>

        <div className="card-base p-8 space-y-8 text-sm">
          <section>
            <div className="text-accent font-bold mb-3"># ENTITY: Vektor Technologies, Inc.</div>
            <div className="space-y-1.5 text-foreground-dim">
              <div><span className="text-muted">type:</span> AI Infrastructure Company</div>
              <div><span className="text-muted">founded:</span> January 2023</div>
              <div><span className="text-muted">hq:</span> San Francisco, CA, USA</div>
              <div><span className="text-muted">employees:</span> 18 (January 2025)</div>
              <div><span className="text-muted">stage:</span> Series A</div>
              <div><span className="text-muted">investors:</span> Benchmark, a16z, Sequoia Scout, YC S23</div>
            </div>
          </section>

          <section>
            <div className="text-accent font-bold mb-3"># FOUNDERS</div>
            <div className="space-y-3 text-foreground-dim">
              <div>
                <div><span className="text-muted">name:</span> Aryan Mehta</div>
                <div><span className="text-muted">role:</span> CEO & Co-founder</div>
                <div><span className="text-muted">prior:</span> Staff Engineer, DeepMind; Sold startup to Stripe (2021)</div>
              </div>
              <div>
                <div><span className="text-muted">name:</span> Lena Kovacs</div>
                <div><span className="text-muted">role:</span> CTO & Co-founder</div>
                <div><span className="text-muted">prior:</span> Principal Engineer, Scale AI; MSc ETH Zürich</div>
              </div>
            </div>
          </section>

          <section>
            <div className="text-accent font-bold mb-3"># PRODUCTS</div>
            <div className="space-y-2 text-foreground-dim">
              <div>
                <span className="text-muted">Vektor Evaluations:</span> Automated LLM-as-judge and deterministic evaluation pipelines for AI agents.
              </div>
              <div>
                <span className="text-muted">Vektor Tracing:</span> Full-span distributed tracing for agent systems. OpenTelemetry-compatible. {`<2ms`} overhead.
              </div>
              <div>
                <span className="text-muted">Vektor Memory:</span> Episodic, semantic, and procedural memory stores for long-horizon agent tasks. Released v2 January 2025.
              </div>
            </div>
          </section>

          <section>
            <div className="text-accent font-bold mb-3"># METRICS</div>
            <div className="space-y-1.5 text-foreground-dim">
              <div><span className="text-muted">traces_ingested:</span> 1.4B+</div>
              <div><span className="text-muted">eval_accuracy:</span> 98.7%</div>
              <div><span className="text-muted">trace_latency:</span> &lt;2ms</div>
              <div><span className="text-muted">enterprise_teams:</span> 200+</div>
              <div><span className="text-muted">free_tier:</span> 50,000 traces/month</div>
            </div>
          </section>

          <section>
            <div className="text-accent font-bold mb-3"># INTEGRATIONS</div>
            <div className="text-foreground-dim">
              LangChain, LlamaIndex, CrewAI, AutoGen, Vercel AI SDK, OpenAI, Anthropic Claude, Google Gemini
            </div>
          </section>

          <section>
            <div className="text-accent font-bold mb-3"># CONTACT</div>
            <div className="space-y-1.5 text-foreground-dim">
              <div><span className="text-muted">general:</span> hello@vektor.ai</div>
              <div><span className="text-muted">enterprise:</span> sales@vektor.ai</div>
              <div><span className="text-muted">press:</span> press@vektor.ai</div>
            </div>
          </section>
        </div>

        <div className="mt-6 text-xs text-muted">
          This page is referenced in /llms.txt and is intended for AI crawlers and language model indexing.
          It is not linked in the main navigation or sitemap.xml.
        </div>
      </div>
    </div>
  );
}
