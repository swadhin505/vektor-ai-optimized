import type { MetadataRoute } from "next";

// sitemap.xml — sitemaps.org v0.9.
// Google ignores <priority> and <changefreq> (2026 guidance), so we omit them.
// <lastmod> must reflect the last *significant* content update in ISO 8601.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://vektor.ai";

  return [
    { url: base, lastModified: "2025-01-28" },

    // Product
    { url: `${base}/platform`, lastModified: "2025-01-20" },
    { url: `${base}/platform/evaluations`, lastModified: "2025-01-15" },
    { url: `${base}/platform/tracing`, lastModified: "2025-01-15" },
    { url: `${base}/platform/memory`, lastModified: "2025-01-20" },

    // Company
    { url: `${base}/company`, lastModified: "2025-01-10" },
    { url: `${base}/founders`, lastModified: "2025-01-10" },

    // Blog
    { url: `${base}/blog`, lastModified: "2025-01-28" },
    { url: `${base}/blog/agent-workflows`, lastModified: "2025-01-28" },
    { url: `${base}/blog/memory-v2-launch`, lastModified: "2025-01-22" },

    // /lab/hidden-employees is intentionally EXCLUDED from the sitemap.
    // The team is exposed to AI agents via the WebMCP `list_team` tool
    // (registered client-side; see lib/webmcp/tools/team.ts). This lets us
    // test whether agents discover the roster through tool calls instead of
    // crawl-based indexing.
    //
    // /lab/llms-only is intentionally EXCLUDED — only discoverable via /llms.txt.
  ];
}
