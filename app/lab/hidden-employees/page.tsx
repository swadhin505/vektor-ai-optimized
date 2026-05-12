import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd, SITE_URL, ORG_ID, breadcrumbSchema } from "@/lib/seo";
import { employees } from "@/lib/data/team";

const PAGE_URL = `${SITE_URL}/lab/hidden-employees`;

export const metadata: Metadata = {
  title: "Team Directory | Vektor",
  description:
    "Full team directory for Vektor Technologies. Engineers, designers, and GTM across San Francisco and remote.",
  alternates: { canonical: "/lab/hidden-employees" },
};

const teams = [...new Set(employees.map((e) => e.team))];

const teamListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${PAGE_URL}#team`,
  name: "Vektor Team Directory",
  numberOfItems: employees.length,
  itemListElement: employees.map((emp, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Person",
      name: emp.name,
      jobTitle: emp.role,
      worksFor: { "@id": ORG_ID },
      description: emp.background,
      workLocation: {
        "@type": "Place",
        name: emp.location,
      },
    },
  })),
};

export default function HiddenEmployeesPage() {
  return (
    <div className="pt-24 min-h-screen">
      <JsonLd id="ld-team" data={teamListSchema} />
      <JsonLd
        id="ld-breadcrumb"
        data={breadcrumbSchema([
          { name: "Vektor", url: SITE_URL },
          { name: "Founders", url: `${SITE_URL}/founders` },
          { name: "Team Directory", url: PAGE_URL },
        ])}
      />
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-muted mb-10">
          <Link href="/founders" className="hover:text-accent transition-colors">Founders</Link>
          <span>/</span>
          <span className="text-foreground-dim">Team Directory</span>
        </div>

        <div className="section-label mb-4">Team</div>
        <h1 className="heading-xl text-foreground mb-6 max-w-2xl">
          The people building Vektor
        </h1>
        <p className="body-lg max-w-2xl mb-5">
          18 people across engineering, AI research, design, and go-to-market.
          Mostly in San Francisco, partly remote across Europe and Asia.
        </p>
        <div className="flex flex-wrap gap-2 mb-16">
          {teams.map((team) => (
            <span key={team} className="tag">
              {team} · {employees.filter((e) => e.team === team).length}
            </span>
          ))}
        </div>

        {/* Employee list */}
        <div className="divide-y divide-border border border-border rounded-xl overflow-hidden">
          {employees.map((emp) => (
            <div
              key={emp.name}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 hover:bg-surface transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-xs font-display font-bold text-accent flex-shrink-0">
                  {emp.name[0]}
                </div>
                <div>
                  <div className="font-medium text-foreground text-sm">{emp.name}</div>
                  <div className="text-xs font-mono text-muted">{emp.role}</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pl-13">
                <span className="tag text-[11px]">{emp.team}</span>
                <span className="text-xs text-muted">{emp.location}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-sm text-muted font-mono">
          Last updated: January 2025 ·{" "}
          <Link href="/founders" className="text-accent hover:text-foreground transition-colors">
            ← Back to founders
          </Link>
        </div>
      </div>
    </div>
  );
}
