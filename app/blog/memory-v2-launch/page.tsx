import Link from "next/link";
import type { Metadata } from "next";
import {
  JsonLd,
  SITE_URL,
  articleSchema,
  breadcrumbSchema,
} from "@/lib/seo";

const POST_URL = `${SITE_URL}/blog/memory-v2-launch`;

export const metadata: Metadata = {
  title: "Why We Rebuilt Memory From Scratch | Blog",
  description:
    "Memory v1 was a thin vector-store wrapper. Memory v2 is a real system: episodic, semantic, and procedural stores with selective compression and optimistic locking.",
  alternates: { canonical: "/blog/memory-v2-launch" },
  openGraph: {
    type: "article",
    url: POST_URL,
    title: "Why We Rebuilt Memory From Scratch",
    publishedTime: "2025-01-22",
    modifiedTime: "2025-01-22",
    authors: [`${SITE_URL}/founders#lena-kovacs`],
  },
};

export default function BlogMemoryV2Page() {
  return (
    <div className="pt-24 min-h-screen">
      <JsonLd
        id="ld-article"
        data={articleSchema({
          url: POST_URL,
          headline: "Why We Rebuilt Memory From Scratch",
          description:
            "Memory v1 was a thin vector-store wrapper. Memory v2 is a real system: episodic, semantic, and procedural stores with selective compression and optimistic locking.",
          datePublished: "2025-01-22",
          dateModified: "2025-01-22",
          authorName: "Lena Kovacs",
          authorUrl: `${SITE_URL}/founders#lena-kovacs`,
          keywords: [
            "agent memory",
            "episodic memory",
            "semantic memory",
            "procedural memory",
            "optimistic locking",
            "memory compression",
          ],
        })}
      />
      <JsonLd
        id="ld-breadcrumb"
        data={breadcrumbSchema([
          { name: "Vektor", url: SITE_URL },
          { name: "Blog", url: `${SITE_URL}/blog` },
          { name: "Memory v2", url: POST_URL },
        ])}
      />
      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-muted mb-10">
          <Link href="/" className="hover:text-accent transition-colors">
            Vektor
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-accent transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="text-foreground-dim">Memory v2</span>
        </div>

        <div className="metric-badge mb-5">Product · 4 min read</div>
        <h1 className="heading-xl text-foreground mb-6">
          Why We Rebuilt Memory From Scratch
        </h1>
        <p className="body-lg mb-8">
          Memory v1 shipped in eight weeks. It was a thin wrapper over a vector
          store with a nice SDK. It got us to 200 customers, and then it started
          to break in ways a wrapper can&apos;t fix.
        </p>

        {/* Author */}
        <div className="flex items-center gap-3 pb-8 mb-10 border-b border-border">
          <div className="w-9 h-9 rounded-full bg-surface-2 border border-border flex items-center justify-center text-xs font-mono text-accent">
            L
          </div>
          <div>
            <div className="text-sm font-medium text-foreground">Lena Kovacs</div>
            <div className="text-xs font-mono text-muted">
              Jan 22, 2025 · CTO, Vektor
            </div>
          </div>
        </div>

        {/* Article content */}
        <article className="prose-custom space-y-6 text-foreground-dim text-base leading-relaxed">
          <p>
            The first signal something was wrong came from a support team running
            two agents on shared context. Agent A would summarize a customer&apos;s
            history. Agent B, ten seconds later, would overwrite that summary with
            a less useful one. The customer never saw it — but the next agent in
            the chain did, and answered the wrong question.
          </p>

          <h2 className="font-display text-2xl font-bold text-foreground mt-8 mb-3">
            What v1 got wrong
          </h2>
          <p>
            We had one store. Everything went into it — past turns, world facts,
            user preferences, learned workflows — and we asked the embedding to
            sort it out at retrieval time. It mostly worked. It also blended
            episodic recall (&ldquo;what did the user say last week&rdquo;) with
            semantic lookup (&ldquo;what&apos;s our refund policy&rdquo;) in ways
            that quietly hurt accuracy.
          </p>

          <h2 className="font-display text-2xl font-bold text-foreground mt-8 mb-3">
            Three stores, not one
          </h2>
          <p>
            Memory v2 splits storage into three first-class types: episodic,
            semantic, and procedural. Each has its own write path, its own
            retention policy, and its own retrieval ranking. The SDK lets you
            address them independently, but the dashboard shows them as one
            timeline.
          </p>

          <h2 className="font-display text-2xl font-bold text-foreground mt-8 mb-3">
            Selective compression
          </h2>
          <p>
            Long-horizon agents drown in their own history. v2 compresses cold
            episodic memory into salience-weighted summaries on a rolling schedule
            — you keep the facts, drop the noise. The compression model is a
            distilled small LM we trained on labeled importance pairs.
          </p>

          <h2 className="font-display text-2xl font-bold text-foreground mt-8 mb-3">
            Optimistic locking
          </h2>
          <p>
            Back to the support team: shared memory across agents needs the same
            concurrency primitives as a database. v2 attaches a version stamp to
            every memory write. Conflicting writes surface as a span event in the
            trace view, so you see the collision instead of inheriting a corrupted
            state.
          </p>

          <h2 className="font-display text-2xl font-bold text-foreground mt-8 mb-3">
            What&apos;s next
          </h2>
          <p>
            We&apos;re working on cross-tenant federated memory and on a smaller,
            on-device variant for latency-sensitive agents. If you&apos;re building
            something long-horizon, we&apos;d love to talk.
          </p>
        </article>

        {/* Footer CTA */}
        <div className="mt-16 card-base p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="font-display font-bold text-foreground mb-1">
              Try Memory v2
            </div>
            <div className="text-sm text-foreground-dim">
              Free for the first 100k vectors. No credit card.
            </div>
          </div>
          <Link href="/platform/memory" className="btn-primary flex-shrink-0">
            Read the docs →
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
