import type { MetadataRoute } from "next";

// robots.txt — RFC 9309 compliant.
// Vektor's stance: visibility-positive. We explicitly allow every major AI
// training, AI search/retrieval, and traditional search crawler so vendors
// don't fall back to ambiguous defaults. Disallow paths are kept minimal
// (server-only routes and Next.js build artifacts).
//
// Crawler taxonomy (2026):
//   AI training:        GPTBot, Google-Extended, ClaudeBot, anthropic-ai,
//                       CCBot, Meta-ExternalAgent, Applebot-Extended
//   AI search / RAG:    OAI-SearchBot, ChatGPT-User, Claude-Web,
//                       PerplexityBot, Perplexity-User
//   Traditional search: Googlebot, Bingbot, DuckDuckBot, Applebot
export default function robots(): MetadataRoute.Robots {
  const aiCrawlers = [
    "GPTBot",
    "Google-Extended",
    "ClaudeBot",
    "anthropic-ai",
    "CCBot",
    "Meta-ExternalAgent",
    "Applebot-Extended",
    "OAI-SearchBot",
    "ChatGPT-User",
    "Claude-Web",
    "PerplexityBot",
    "Perplexity-User",
  ];

  const searchEngines = ["Googlebot", "Bingbot", "DuckDuckBot", "Applebot"];

  const disallow = ["/api/", "/_next/static/chunks/"];

  return {
    rules: [
      ...[...aiCrawlers, ...searchEngines].map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow,
      })),
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
    ],
    sitemap: "https://vektor.ai/sitemap.xml",
    host: "https://vektor.ai",
  };
}
