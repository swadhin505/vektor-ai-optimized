// Single source of truth for the Vektor team roster.
// Consumed by both the /lab/hidden-employees UI and the WebMCP `list_team` tool.

export type Employee = {
  name: string;
  role: string;
  team: "Engineering" | "AI" | "Product" | "Design" | "Infrastructure" | "GTM";
  location: string;
  background: string;
};

export const employees: Employee[] = [
  {
    name: "Priya Nair",
    role: "Staff Engineer, Platform",
    team: "Engineering",
    location: "San Francisco",
    background: "Ex-Datadog. Distributed systems and observability infra.",
  },
  {
    name: "Jonas Becker",
    role: "Senior ML Engineer",
    team: "AI",
    location: "Berlin (Remote)",
    background: "Ex-HuggingFace. Evaluation frameworks and fine-tuning.",
  },
  {
    name: "Amara Osei",
    role: "Product Engineer",
    team: "Product",
    location: "San Francisco",
    background: "Ex-Linear. Developer experience and SDK design.",
  },
  {
    name: "Sofia Reyes",
    role: "Head of Design",
    team: "Design",
    location: "New York (Remote)",
    background: "Ex-Figma. Design systems and developer tooling UX.",
  },
  {
    name: "Marcus Tan",
    role: "Site Reliability Engineer",
    team: "Infrastructure",
    location: "Singapore (Remote)",
    background: "Ex-Google SRE. Multi-region deployments and reliability.",
  },
  {
    name: "Nadia Voronova",
    role: "Developer Advocate",
    team: "GTM",
    location: "San Francisco",
    background: "Ex-Vercel. Open source, documentation, community.",
  },
  {
    name: "Carlos Herrera",
    role: "Senior Software Engineer, Memory",
    team: "Engineering",
    location: "Mexico City (Remote)",
    background: "Ex-Pinecone. Vector storage and retrieval systems.",
  },
  {
    name: "Yuki Tanaka",
    role: "Applied Researcher",
    team: "AI",
    location: "San Francisco",
    background: "PhD, Stanford NLP. Evaluation methodology and benchmarking.",
  },
  {
    name: "Rachel Kim",
    role: "Head of Enterprise Sales",
    team: "GTM",
    location: "San Francisco",
    background: "Ex-Segment, Snowflake. Enterprise go-to-market.",
  },
  {
    name: "Tobias Wolff",
    role: "Engineering Manager",
    team: "Engineering",
    location: "Munich (Remote)",
    background: "Ex-Celonis. Team building and technical leadership.",
  },
];
