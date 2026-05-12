# GEO — Generative Engine Optimization

What was added to make Vektor's site legible to AI search engines (ChatGPT, Claude, Perplexity, Google AI Overviews, Gemini). Content and UI were not touched — every change is invisible to humans.

## What ships

1. **JSON-LD structured data** on every public page
2. **`/llms-full.txt`** — full-content companion to existing `/llms.txt`
3. **Canonical URLs** on every page
4. **Per-page OpenGraph** for blog posts (article type, author, dates)

---

## 1. JSON-LD

**What:** schema.org structured data in `<script type="application/ld+json">` blocks. AI engines parse these to extract entity facts (who, what, when) and cite them more often. ~30–40% citation-rate lift in published research.

**Where:**

| Schema | Page | Purpose |
|---|---|---|
| `Organization` | `app/layout.tsx` (site-wide) | Anchors Vektor as a single entity. `@id` is referenced by every other schema. |
| `WebSite` | `app/layout.tsx` (site-wide) | Publisher relationship for all content. |
| `Article` | `app/blog/agent-workflows/page.tsx`, `app/blog/memory-v2-launch/page.tsx` | `dateModified` + `author` are the strongest GEO citation signals. |
| `Blog` + `BlogPosting[]` | `app/blog/page.tsx` | Index of all posts for crawlers that only fetch list pages. |
| `Person` × 2 | `app/founders/page.tsx` | Founder bios with `@id` matching `Organization.founder`. |
| `AboutPage` | `app/company/page.tsx` | Binds the company page to the Org entity. |
| `ItemList` (products) | `app/platform/page.tsx` | Lists the three product detail pages. |
| `SoftwareApplication` × 3 | `app/platform/evaluations`, `…/tracing`, `…/memory` | Product entities with `featureList` and `offers`. |
| `ItemList` (team) | `app/lab/hidden-employees/page.tsx` | 10 `Person` entries — increases entity coverage. |
| `BreadcrumbList` | Every non-root page | Site hierarchy signal. |

**Why this structure:** every schema uses a stable `@id` URL so engines resolve cross-references instead of treating each page's entity as a new node. `Organization.founder` points to `/founders#aryan-mehta` and `/founders#lena-kovacs` — the same `@id`s the founders page emits.

**How it's wired:** `lib/seo.tsx` exposes builder functions (`articleSchema`, `personSchema`, `softwareApplicationSchema`, `breadcrumbSchema`) and a `<JsonLd>` component. Pages call the builders and drop the component into JSX — server-rendered, no client JS.

---

## 2. `/llms-full.txt`

**What:** plain-markdown dump of every public page in one file, served from `public/llms-full.txt`. Companion to the existing `/llms.txt` (which is a curated link list — Answer.AI llms.txt spec).

**Where:** `public/llms-full.txt`, plus a pointer added to `public/llms.txt` so the short index advertises the full file.

**Why:** AI agents fetch `/llms-full.txt` ~2× more often than `/llms.txt` (Profound data, 2025). The full file lets an agent answer questions about Vektor in a single fetch — no crawling of HTML pages. Hand-curated rather than HTML-stripped so it's clean for ingestion.

---

## 3. Canonical URLs

**What:** `alternates.canonical` set on every page's `Metadata` export.

**Where:** root layout sets `"/"`; each page sets its own path.

**Why:** prevents duplicate-URL ambiguity (trailing slash, query strings, www vs non-www) when AI engines deduplicate sources before citing.

---

## 4. Per-page OpenGraph (blog)

**What:** `openGraph.type = "article"`, `publishedTime`, `modifiedTime`, `authors` on blog posts.

**Where:** `app/blog/agent-workflows/page.tsx`, `app/blog/memory-v2-launch/page.tsx`.

**Why:** social and AI scrapers that don't parse JSON-LD fall back to OG. Article-typed OG provides the same author/date signals through a second channel.

---

## What was deliberately not changed

- **Content** — no copy edits, no new sections.
- **UI** — no visual changes; all additions are in `<head>` or `<script>` blocks.
- **`robots.ts` / `sitemap.ts`** — already well-configured (AI bot allowlist, ISO dates).
- **`/lab/llms-only`** — kept as-is (already optimized; `noindex` is intentional).

---

## Verification

```bash
npm run build         # type-check + static generation passes
# Validate any rendered page at https://search.google.com/test/rich-results
# Validate llms files at https://llmstxt.org/ (informal)
```

## File map

```
lib/seo.tsx                                NEW — JSON-LD builders + <JsonLd> component
public/llms-full.txt                       NEW — full content dump
public/llms.txt                            UPDATED — links to llms-full.txt
app/layout.tsx                             UPDATED — Organization + WebSite schema, canonical
app/page.tsx                               UPDATED — canonical
app/blog/page.tsx                          UPDATED — Blog schema, breadcrumb, canonical
app/blog/agent-workflows/page.tsx          UPDATED — Article schema, breadcrumb, OG article, canonical
app/blog/memory-v2-launch/page.tsx         UPDATED — Article schema, breadcrumb, OG article, canonical
app/company/page.tsx                       UPDATED — AboutPage schema, breadcrumb, canonical
app/founders/page.tsx                      UPDATED — 2× Person schema, breadcrumb, canonical
app/platform/page.tsx                      UPDATED — ItemList schema, breadcrumb, canonical
app/platform/evaluations/page.tsx          UPDATED — SoftwareApplication schema, breadcrumb, canonical
app/platform/tracing/page.tsx              UPDATED — SoftwareApplication schema, breadcrumb, canonical
app/platform/memory/page.tsx               UPDATED — SoftwareApplication schema, breadcrumb, canonical
app/lab/hidden-employees/page.tsx          UPDATED — ItemList of Person, breadcrumb, canonical
```
