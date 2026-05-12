import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd, SITE_URL, ORG_ID, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes from the Vektor team on agent evaluation, tracing, memory, and the realities of shipping AI in production.",
  alternates: { canonical: "/blog" },
};

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE_URL}/blog`,
  name: "Vektor Blog",
  url: `${SITE_URL}/blog`,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-US",
  blogPost: [
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/agent-workflows`,
      headline: "Designing Reliable Multi-Agent Workflows",
      datePublished: "2025-01-28",
      author: { "@id": `${SITE_URL}/founders#aryan-mehta`, name: "Aryan Mehta" },
    },
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/memory-v2-launch`,
      headline: "Why We Rebuilt Memory From Scratch",
      datePublished: "2025-01-22",
      author: { "@id": `${SITE_URL}/founders#lena-kovacs`, name: "Lena Kovacs" },
    },
  ],
};

const posts = [
  {
    slug: "agent-workflows",
    title: "Designing Reliable Multi-Agent Workflows",
    excerpt:
      "Failure modes compound across orchestrated agents. The evaluation patterns we use to keep multi-agent systems honest — handoff schemas, loop detection, and memory coherence.",
    author: "Aryan Mehta",
    authorInitial: "A",
    role: "CEO, Vektor",
    date: "Jan 28, 2025",
    readTime: "8 min read",
    tag: "Technical",
  },
  {
    slug: "memory-v2-launch",
    title: "Why We Rebuilt Memory From Scratch",
    excerpt:
      "Memory v1 was a thin wrapper over a vector store. Memory v2 is a real system — three first-class stores, selective compression, and optimistic locking across agents.",
    author: "Lena Kovacs",
    authorInitial: "L",
    role: "CTO, Vektor",
    date: "Jan 22, 2025",
    readTime: "4 min read",
    tag: "Product",
  },
];

export default function BlogIndexPage() {
  return (
    <div className="pt-24 min-h-screen">
      <JsonLd id="ld-blog" data={blogSchema} />
      <JsonLd
        id="ld-breadcrumb"
        data={breadcrumbSchema([
          { name: "Vektor", url: SITE_URL },
          { name: "Blog", url: `${SITE_URL}/blog` },
        ])}
      />
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="section-label mb-4">Blog</div>
        <h1 className="heading-xl text-foreground mb-6 max-w-2xl">
          Notes from the Vektor team
        </h1>
        <p className="body-lg max-w-2xl mb-16">
          Engineering posts on agent evaluation, tracing, memory, and the messy
          reality of shipping AI to production users.
        </p>

        <div className="space-y-5">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="card-base card-hover group block p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="tag">{post.tag}</span>
                <span className="text-xs font-mono text-muted">
                  {post.date} · {post.readTime}
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                {post.title}
              </h2>
              <p className="text-sm text-foreground-dim leading-relaxed mb-5 max-w-2xl">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-surface-2 border border-border flex items-center justify-center text-xs font-mono text-accent">
                  {post.authorInitial}
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">
                    {post.author}
                  </div>
                  <div className="text-xs font-mono text-muted">{post.role}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
