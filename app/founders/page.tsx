import type { Metadata } from "next";
import { JsonLd, SITE_URL, breadcrumbSchema, personSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Founders",
  description:
    "Aryan Mehta and Lena Kovacs are the co-founders of Vektor. Previously at DeepMind, Scale AI, and Stripe.",
  alternates: { canonical: "/founders" },
};

const aryanSchema = personSchema({
  id: `${SITE_URL}/founders#aryan-mehta`,
  name: "Aryan Mehta",
  jobTitle: "CEO & Co-founder, Vektor",
  description:
    "Previously Staff Engineer at DeepMind on RL agent evaluation infrastructure. CS PhD dropout from Stanford. Built and sold a developer-tooling startup acquired by Stripe in 2021.",
  knowsAbout: ["Agent evaluation", "ML infrastructure", "Developer tools"],
  alumniOf: ["DeepMind", "Stanford University", "Stripe"],
});

const lenaSchema = personSchema({
  id: `${SITE_URL}/founders#lena-kovacs`,
  name: "Lena Kovacs",
  jobTitle: "CTO & Co-founder, Vektor",
  description:
    "Previously Principal Engineer at Scale AI, led data-pipeline evaluation at scale and built distributed tracing systems for LLM providers. MSc in Computer Science, ETH Zürich.",
  knowsAbout: ["Distributed systems", "Observability", "LLM infrastructure"],
  alumniOf: ["Scale AI", "ETH Zürich"],
});

const founders = [
  {
    name: "Aryan Mehta",
    role: "CEO & Co-founder",
    background: "Previously Staff Engineer at DeepMind, focused on RL agent evaluation infrastructure. CS PhD dropout from Stanford. Built and sold a developer tooling startup (acquired by Stripe, 2021).",
    expertise: ["Agent evaluation", "ML infrastructure", "Developer tools"],
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Lena Kovacs",
    role: "CTO & Co-founder",
    background: "Previously Principal Engineer at Scale AI, led the data pipeline for training data evaluation at scale. Built distributed tracing systems for LLM providers. MSc in Computer Science, ETH Zürich.",
    expertise: ["Distributed systems", "Observability", "LLM infrastructure"],
    linkedin: "#",
    twitter: "#",
  },
];

export default function FoundersPage() {
  return (
    <div className="pt-24 min-h-screen">
      <JsonLd id="ld-person-aryan" data={aryanSchema} />
      <JsonLd id="ld-person-lena" data={lenaSchema} />
      <JsonLd
        id="ld-breadcrumb"
        data={breadcrumbSchema([
          { name: "Vektor", url: SITE_URL },
          { name: "Founders", url: `${SITE_URL}/founders` },
        ])}
      />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="section-label mb-4">Founders</div>
        <h1 className="heading-xl text-foreground mb-6 max-w-2xl">
          Built by engineers who felt the pain
        </h1>
        <p className="body-lg max-w-2xl mb-16">
          Aryan and Lena spent years building AI infrastructure at DeepMind and
          Scale AI before starting Vektor. They know what it takes to take agents
          from demo to production.
        </p>

        {/* Founder cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {founders.map((f) => (
            <div key={f.name} className="card-base p-8">
              {/* Avatar placeholder */}
              <div className="w-16 h-16 rounded-2xl bg-surface-2 border border-border flex items-center justify-center mb-6">
                <span className="text-xl font-display font-bold text-accent">
                  {f.name[0]}
                </span>
              </div>
              <h2 className="font-display text-xl font-bold text-foreground mb-1">
                {f.name}
              </h2>
              <p className="text-sm font-mono text-accent mb-4">{f.role}</p>
              <p className="text-sm text-foreground-dim leading-relaxed mb-5">
                {f.background}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {f.expertise.map((e) => (
                  <span key={e} className="tag">{e}</span>
                ))}
              </div>
              <div className="flex gap-3">
                <a href={f.linkedin} className="btn-ghost text-xs px-4 py-2">
                  LinkedIn
                </a>
                <a href={f.twitter} className="btn-ghost text-xs px-4 py-2">
                  Twitter / X
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Team section */}
        <div className="card-base p-8">
          <h3 className="font-display font-bold text-foreground text-lg mb-2">
            The team behind the founders
          </h3>
          <p className="text-sm text-foreground-dim leading-relaxed">
            Vektor is 18 people and growing. We move fast, care about craft, and
            are genuinely obsessed with making agent debugging feel effortless.
            Our team spans infrastructure, ML, product, and design.
          </p>
        </div>
      </div>
    </div>
  );
}
