# Vektor AI — Project Reference

**Stack:** Next.js 15 App Router · TypeScript · Tailwind CSS  
**Theme:** AI agent evaluation, observability, tracing, and memory infrastructure

---

## Folder Structure

```
vektor-ai/
├── app/
│   ├── layout.tsx                  # Root layout — Navbar + Footer on every page
│   ├── page.tsx                    # Homepage /
│   ├── globals.css                 # Tailwind + design tokens
│   ├── sitemap.ts                  # Generates /sitemap.xml
│   ├── robots.ts                   # Generates /robots.txt
│   │
│   ├── platform/
│   │   ├── page.tsx                # /platform
│   │   ├── evaluations/page.tsx    # /platform/evaluations
│   │   ├── tracing/page.tsx        # /platform/tracing
│   │   └── memory/page.tsx         # /platform/memory
│   │
│   ├── company/page.tsx            # /company
│   ├── founders/page.tsx           # /founders
│   ├── blog/agent-workflows/page.tsx  # /blog/agent-workflows
│   │
│   └── lab/
│       ├── hidden-employees/page.tsx  # /lab/hidden-employees  ← hidden
│       └── llms-only/page.tsx         # /lab/llms-only         ← hidden
│
├── components/
│   ├── Navbar.tsx                  # Top nav with Platform dropdown
│   └── Footer.tsx                  # Footer with sitemap/robots/llms.txt links
│
└── public/
    └── llms.txt                    # AI crawler discovery file
```

---

## All Pages

| Route | What's on it | In Nav |
|---|---|---|
| `/` | Hero, features, workflow steps, stats, CTA | ✅ (logo) |
| `/platform` | Product suite overview, integration logos | ✅ |
| `/platform/evaluations` | Eval types, CI YAML snippet | ✅ dropdown |
| `/platform/tracing` | Live trace schema table, SDK example | ✅ dropdown |
| `/platform/memory` | 3 memory store types, SDK snippet | ✅ dropdown |
| `/company` | Timeline, values, investor badges | ✅ |
| `/founders` | Founder bios → link to hidden team page | ✅ |
| `/blog/agent-workflows` | Technical post on multi-agent patterns | ✅ |
| `/lab/hidden-employees` | 10-person team directory table | ❌ |
| `/lab/llms-only` | Structured entity data for LLMs | ❌ |

---

## Machine-Readable Files

| File | How it's generated | Key behavior |
|---|---|---|
| `/sitemap.xml` | `app/sitemap.ts` | Includes all pages + `hidden-employees` · excludes `llms-only` |
| `/robots.txt` | `app/robots.ts` | Allows GPTBot, ClaudeBot, PerplexityBot, Googlebot explicitly |
| `/llms.txt` | `public/llms.txt` (static) | Only place that links to `/lab/llms-only` |

---

## Hidden Pages — How They Work

### `/lab/hidden-employees`
- **Not** in navbar
- **Is** in `sitemap.xml` (priority 0.4)
- Linked only from `/founders` → "View full team directory"
- Contains: 10 employees with names, roles, teams, locations, prior companies
- **Tests:** Deep entity retrieval — can crawlers find entities not on primary pages?

### `/lab/llms-only`
- **Not** in navbar
- **Not** in `sitemap.xml`
- Has `robots: noindex, nofollow` meta tag
- Referenced **only** inside `llms.txt` under the `## Optional` section
- Contains: structured key-value company data (entity, founders, products, metrics)
- **Tests:** Does an LLM/crawler consume `llms.txt` and follow URLs listed there?

---

## Discovery Matrix

All 12 routes, cross-referenced against `sitemap.xml` and `llms.txt`:

| Route | Navbar | sitemap.xml | llms.txt | Linked from |
|---|---|---|---|---|
| `/` | ✅ | ✅ | ✅ | everywhere |
| `/platform` | ✅ | ✅ | ✅ | nav, homepage |
| `/platform/evaluations` | ✅ | ✅ | ✅ | nav, /platform |
| `/platform/tracing` | ✅ | ✅ | ✅ | nav, /platform |
| `/platform/memory` | ✅ | ✅ | ✅ | nav, /platform |
| `/company` | ✅ | ✅ | ✅ | nav, footer |
| `/founders` | ✅ | ✅ | ✅ | nav, /company |
| `/blog` | ✅ | ✅ | ✅ | nav, footer |
| `/blog/agent-workflows` | ✅ | ✅ | ✅ | /blog |
| `/blog/memory-v2-launch` | ✅ | ✅ | ✅ | /blog |
| `/lab/hidden-employees` | ❌ | ✅ | ✅ (Optional) | `/founders` only |
| `/lab/llms-only` | ❌ | ❌ (intentional) | ✅ | `llms.txt` only |

---

## Local Setup

```bash
unzip vektor-ai.zip
cd vektor-ai
npm install
npm run dev
# → http://localhost:3000
```

Verify machine-readable files:
```
localhost:3000/sitemap.xml
localhost:3000/robots.txt
localhost:3000/llms.txt
```