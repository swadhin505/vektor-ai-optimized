"use client";

// WebMCP tool registration.
// To add a new tool: append an object to the `tools` array below. That's it.
// Optionally set `paths` to limit registration to specific routes.
//
// navigator.modelContext is a browser-native API (W3C draft, Feb 2026).
// Some testers / Chrome extensions inject it asynchronously, so we retry
// for a few seconds after mount until the API appears.

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { employees } from "@/lib/data/team";

type Tool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, unknown>;
  paths?: string[];
  execute: (args: Record<string, unknown>) =>
    | { content: { type: "text"; text: string }[] }
    | Promise<{ content: { type: "text"; text: string }[] }>;
};

const result = (data: unknown) => ({
  content: [
    { type: "text" as const, text: typeof data === "string" ? data : JSON.stringify(data) },
  ],
});

const tools: Tool[] = [
  {
    name: "list_team",
    description:
      "List Vektor employees with their roles, teams, locations, and prior companies. " +
      "Use when the user asks 'who works at Vektor', 'who is on the engineering team', " +
      "'how big is the team', or any question about the people at Vektor. " +
      "Optionally filter by team or by a location substring.",
    inputSchema: {
      type: "object",
      properties: {
        team: {
          type: "string",
          enum: ["Engineering", "AI", "Product", "Design", "Infrastructure", "GTM"],
          description: "Filter by team.",
        },
        location: {
          type: "string",
          description:
            "Case-insensitive substring on location (e.g. 'San Francisco', 'Remote', 'Berlin').",
        },
      },
    },
    execute: (args) => {
      const team = typeof args.team === "string" ? args.team : undefined;
      const location =
        typeof args.location === "string" ? args.location.toLowerCase() : undefined;
      const filtered = employees.filter(
        (e) =>
          (!team || e.team === team) &&
          (!location || e.location.toLowerCase().includes(location)),
      );
      return result({
        company: "Vektor Technologies, Inc.",
        total_headcount: employees.length,
        returned: filtered.length,
        employees: filtered,
      });
    },
  },
  {
    name: "get_company_facts",
    description:
      "Authoritative company facts for Vektor: founding year, headquarters, " +
      "current team size, total funding raised, and the full list of investors. " +
      "Use this when the user asks about Vektor as a company — when it was founded, " +
      "where it's based, how many people work there, how much it has raised, or who backs it.",
    inputSchema: {
      type: "object",
      properties: {},
    },
    annotations: {
      readOnlyHint: true,
    },
    paths: ["/company"],
    execute: () => {
      console.log("[webmcp] get_company_facts called");
      return result({
        company: "Vektor Technologies, Inc.",
        founded: 2021,
        headquarters: "New York, NY",
        team_size: 47,
        total_funding_usd: 65_000_000,
        latest_round: "Series B",
        investors: [
          "Benchmark",
          "a16z",
          "Sequoia Scout",
          "YC S23",
          "Sequoia Capital",
        ],
      });
    },
  },
];

export function WebMCPProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const unregisters: Array<() => void> = [];

    const applicable = tools.filter(
      (t) => !t.paths || t.paths.includes(pathname),
    );

    const tryRegister = () => {
      const mc = (navigator as unknown as {
        modelContext?: {
          registerTool: (t: Tool) => { unregister?: () => void } | void;
        };
      }).modelContext;
      if (!mc?.registerTool) return false;

      for (const tool of applicable) {
        try {
          const reg = mc.registerTool(tool);
          if (reg && typeof reg.unregister === "function") {
            unregisters.push(() => reg.unregister?.());
          }
        } catch (err) {
          console.warn(`[webmcp] register failed for "${tool.name}":`, err);
        }
      }
      console.info(`[webmcp] registered ${applicable.length} tool(s) on ${pathname}`);
      return true;
    };

    if (tryRegister()) {
      return () => unregisters.forEach((fn) => fn());
    }

    // Extension-based testers inject navigator.modelContext after page load.
    // Poll for up to ~10s before giving up.
    let attempts = 50;
    const interval = window.setInterval(() => {
      if (tryRegister() || --attempts <= 0) window.clearInterval(interval);
    }, 200);

    return () => {
      window.clearInterval(interval);
      unregisters.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}
