# WebMCP — Agent-Callable Tools

Exposes site capabilities as tools that AI agents (Chrome 146+, Claude/ChatGPT browser agents, Cursor, Copilot, WebMCP testers) can discover and call directly — no scraping. W3C Draft Community Group Report, Feb 2026.

## File map

```
components/WebMCPProvider.tsx   Everything: tool definitions + the client mount.
lib/data/team.ts                Shared employee dataset (also used by the team page).
app/layout.tsx                  Renders <WebMCPProvider /> once at the root.
app/sitemap.ts                  /lab/hidden-employees intentionally NOT listed.
```

Two files total. That's the whole feature.

## How it works

`WebMCPProvider` is a `"use client"` component that reads the current `pathname` and, on mount (and on every route change), calls `navigator.modelContext.registerTool(...)` for every applicable tool in the `tools` array. A tool is applicable when it has no `paths` field or when its `paths` includes the current pathname. On unmount / route change it unregisters. If `navigator.modelContext` doesn't exist yet (some testers inject it after page load), it polls for ~10 seconds before giving up.

Open DevTools and you'll see `[webmcp] registered N tool(s) on <pathname>` when it succeeds.

## Tools currently registered

| Name | Scope | Args | What it returns |
|---|---|---|---|
| `list_team` | site-wide | optional `team` (enum), optional `location` substring | The 10-person Vektor roster — names, roles, teams, locations, prior companies. |
| `get_company_facts` | `/company` only | none | Founding year, HQ, headcount, total funding, latest round, full investor list. Marked `readOnlyHint`. |

## Why `/lab/hidden-employees` is out of the sitemap

The page still renders for anyone who lands on it directly. We dropped it from `sitemap.xml` to test whether agents discover the team through the WebMCP tool call instead of through crawl-based indexing. If they do, this becomes the pattern for surfacing structured data without bloating the sitemap.

## Adding a new tool

Append one entry to the `tools` array in `components/WebMCPProvider.tsx`:

```ts
{
  name: "get_post",
  description: "Use when the user asks for a specific blog post by slug.",
  inputSchema: {
    type: "object",
    properties: { slug: { type: "string", description: "Post slug" } },
    required: ["slug"],
  },
  annotations: { readOnlyHint: true },   // optional
  paths: ["/blog", "/blog/[slug]"],      // optional — omit to register site-wide
  execute: ({ slug }) => result(getPost(slug as string)),
}
```

That's it. The provider picks it up on next mount (or route change).

### Conventions

- **Name:** lowercase snake_case, ≤128 chars, ASCII alphanumeric + `_-.` only (per spec).
- **Description:** lead with **when the user would ask** ("Use when…"), not what the code does. Agents match user intent against the description.
- **inputSchema:** real JSON Schema with `description` on every property. Use `enum` where the value set is fixed. Agents read those when filling args.
- **annotations:** optional hints to the agent runtime. `readOnlyHint: true` signals the tool has no side effects (safe to call without confirmation).
- **paths:** optional array of pathnames where the tool should be registered. Omit for site-wide. Useful for scoping page-specific tools (e.g. `get_company_facts` on `/company`) so agents only see them in context.
- **Return:** always via the `result(...)` helper — pass a plain object or string, it's wrapped into the required `{ content: [{ type: "text", text }] }` shape.

## Browser support / testing

- **Native:** Chrome 146+ Canary with the WebMCP flag enabled. HTTPS only (`localhost` counts; raw private IPs like `192.168.x.x` do **not** count as secure context — use `localhost` or set up HTTPS for LAN testing).
- **Polyfill/tester:** Chrome extensions that polyfill `navigator.modelContext` work on any URL. The provider's retry loop handles the case where the extension injects the API after page load.

Verify in DevTools console:

```js
'modelContext' in navigator           // true once available
navigator.modelContext.registerTool   // function
```

You should see `[webmcp] registered N tool(s) on <pathname>` in the console once registration succeeds. The count varies by route — most pages register 1 (`list_team`), `/company` registers 2 (adds `get_company_facts`).

## Verification

```bash
npm run build    # type-check + static gen
npm run dev      # then open in a WebMCP-capable browser/tester

# On any page — ask: "who works at Vektor?" or "show me the engineering team"
#   → agent should invoke list_team and return the 10 employees.

# On /company — ask: "when was Vektor founded?" or "who are the investors?"
#   → agent should invoke get_company_facts.
```
