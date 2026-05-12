import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd, SITE_URL, ORG_ID, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Vektor is building the infrastructure layer for reliable AI agents. Founded in 2023, headquartered in San Francisco.",
  alternates: { canonical: "/company" },
};

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE_URL}/company`,
  url: `${SITE_URL}/company`,
  name: "About Vektor",
  description:
    "Vektor is building the infrastructure layer for reliable AI agents. Founded in 2023, headquartered in San Francisco.",
  mainEntity: { "@id": ORG_ID },
  inLanguage: "en-US",
};

const timeline = [
  {
    date: "Jan 2023",
    event: "Vektor founded by Aryan Mehta and Lena Kovacs in San Francisco.",
  },
  {
    date: "Jun 2023",
    event: "Closed $4.2M pre-seed round led by Benchmark.",
  },
  {
    date: "Oct 2023",
    event: "Launched Vektor Tracing SDK in private beta. 80 design partners.",
  },
  {
    date: "Feb 2024",
    event: "Closed $18M Series A led by a16z. Launched public beta.",
  },
  {
    date: "Jul 2024",
    event: "Reached 1B traces ingested. Launched Evaluations.",
  },
  {
    date: "Jan 2025",
    event: "Memory v2 released. 200+ enterprise teams on platform.",
  },
];

const values = [
  {
    title: "Reliability over novelty",
    body: "We build for production. Every feature ships with SLAs, not just demos.",
  },
  {
    title: "Developer empathy",
    body: "We talk to engineers daily. The product decisions come from the people building agents.",
  },
  {
    title: "Default to transparency",
    body: "Status page always public. Postmortems always shared. No dark patterns.",
  },
];

export default function CompanyPage() {
  return (
    <div className="pt-24 min-h-screen">
      <JsonLd id="ld-aboutpage" data={aboutPageSchema} />
      <JsonLd
        id="ld-breadcrumb"
        data={breadcrumbSchema([
          { name: "Vektor", url: SITE_URL },
          { name: "Company", url: `${SITE_URL}/company` },
        ])}
      />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="section-label mb-4">Company</div>
        <h1 className="heading-xl text-foreground mb-6 max-w-2xl">
          We&apos;re building for the agentic era
        </h1>
        <p className="body-lg max-w-2xl mb-16">
          Vektor was born from frustration. Debugging LLM agents in 2023 meant
          reading logs, guessing, and hoping. We decided to fix that. Today,
          teams at 200+ companies use Vektor to observe and improve their AI
          systems.
        </p>

        {/* Values */}
        <div className="section-label mb-6">Values</div>
        <div className="grid md:grid-cols-3 gap-5 mb-20">
          {values.map((v) => (
            <div key={v.title} className="card-base p-6">
              <h3 className="font-display font-bold text-foreground mb-2">{v.title}</h3>
              <p className="text-sm text-foreground-dim leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="section-label mb-8">Timeline</div>
        <div className="relative pl-6 border-l border-border space-y-8 mb-20">
          {timeline.map((item) => (
            <div key={item.date} className="relative">
              <div className="absolute -left-[25px] w-4 h-4 rounded-full border-2 border-accent bg-background" />
              <div className="text-xs font-mono text-accent mb-1">{item.date}</div>
              <p className="text-sm text-foreground-dim">{item.event}</p>
            </div>
          ))}
        </div>

        {/* Investors */}
        <div className="section-label mb-6">Backed by</div>
        <div className="flex flex-wrap gap-3 mb-16">
          {["Benchmark", "a16z", "Sequoia Scout", "YC S23"].map((name) => (
            <div key={name} className="tag px-4 py-2">{name}</div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="card-base p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-foreground text-lg mb-1">Join us</h3>
            <p className="text-sm text-foreground-dim">
              We&apos;re hiring engineers, designers, and GTM across San Francisco and remote.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link href="/founders" className="btn-ghost text-sm">Meet the founders</Link>
            <Link href="/platform" className="btn-primary text-sm">View roles</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
