import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WebMCPProvider } from "@/components/WebMCPProvider";
import { JsonLd, organizationSchema, websiteSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    default: "Vektor — AI Agent Infrastructure",
    template: "%s | Vektor",
  },
  description:
    "Vektor is the AI infrastructure platform for evaluating, tracing, and scaling agent systems. Built for teams shipping production AI.",
  metadataBase: new URL("https://vektor.ai"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Vektor",
    title: "Vektor — AI Agent Infrastructure",
    description:
      "Evaluate, trace, and observe every agent interaction. Built for teams shipping production AI.",
    url: "https://vektor.ai",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans bg-background text-foreground">
        <JsonLd id="ld-organization" data={organizationSchema} />
        <JsonLd id="ld-website" data={websiteSchema} />
        <WebMCPProvider />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
