// Centralized JSON-LD helpers for GEO (generative engine optimization).
// All schemas use stable @id URIs so AI engines can resolve entity references
// across pages instead of treating each occurrence as a separate node.

import React from "react";

export const SITE_URL = "https://vektor.ai";

export const ORG_ID = `${SITE_URL}/#organization`;
export const SITE_ID = `${SITE_URL}/#website`;

type JsonLdObject = Record<string, unknown>;

export function JsonLd({ data, id }: { data: JsonLdObject | JsonLdObject[]; id?: string }) {
  return (
    <script
      type="application/ld+json"
      id={id}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const organizationSchema: JsonLdObject = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Vektor",
  legalName: "Vektor Technologies, Inc.",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "AI infrastructure platform for evaluating, tracing, and scaling agent systems.",
  foundingDate: "2023-01",
  foundingLocation: "San Francisco, CA, USA",
  numberOfEmployees: { "@type": "QuantitativeValue", value: 18 },
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Francisco",
    addressRegion: "CA",
    addressCountry: "US",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "hello@vektor.ai",
    },
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "sales@vektor.ai",
    },
    {
      "@type": "ContactPoint",
      contactType: "press",
      email: "press@vektor.ai",
    },
  ],
  founder: [
    { "@type": "Person", "@id": `${SITE_URL}/founders#aryan-mehta`, name: "Aryan Mehta" },
    { "@type": "Person", "@id": `${SITE_URL}/founders#lena-kovacs`, name: "Lena Kovacs" },
  ],
  knowsAbout: [
    "AI agent evaluation",
    "LLM observability",
    "Distributed tracing",
    "Agent memory systems",
    "LLM-as-judge",
  ],
};

export const websiteSchema: JsonLdObject = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE_ID,
  url: SITE_URL,
  name: "Vektor",
  publisher: { "@id": ORG_ID },
  inLanguage: "en-US",
};

export function breadcrumbSchema(
  items: { name: string; url: string }[]
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleSchema(opts: {
  url: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  authorUrl: string;
  wordCount?: number;
  keywords?: string[];
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": opts.url,
    mainEntityOfPage: opts.url,
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: {
      "@type": "Person",
      "@id": opts.authorUrl,
      name: opts.authorName,
    },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    inLanguage: "en-US",
    ...(opts.wordCount ? { wordCount: opts.wordCount } : {}),
    ...(opts.keywords ? { keywords: opts.keywords.join(", ") } : {}),
  };
}

export function personSchema(opts: {
  id: string;
  name: string;
  jobTitle: string;
  description: string;
  worksFor?: boolean;
  knowsAbout?: string[];
  alumniOf?: string[];
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": opts.id,
    name: opts.name,
    jobTitle: opts.jobTitle,
    description: opts.description,
    ...(opts.worksFor !== false ? { worksFor: { "@id": ORG_ID } } : {}),
    ...(opts.knowsAbout ? { knowsAbout: opts.knowsAbout } : {}),
    ...(opts.alumniOf
      ? {
          alumniOf: opts.alumniOf.map((name) => ({
            "@type": "Organization",
            name,
          })),
        }
      : {}),
  };
}

export function softwareApplicationSchema(opts: {
  url: string;
  name: string;
  description: string;
  applicationCategory?: string;
  featureList?: string[];
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": opts.url,
    name: opts.name,
    description: opts.description,
    applicationCategory: opts.applicationCategory ?? "DeveloperApplication",
    operatingSystem: "Cloud, Linux, macOS, Windows",
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free tier: 50,000 traces/month, no credit card required.",
    },
    ...(opts.featureList ? { featureList: opts.featureList } : {}),
  };
}
