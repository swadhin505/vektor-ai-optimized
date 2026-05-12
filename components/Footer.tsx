import Link from "next/link";

const footerLinks = {
  Platform: [
    { label: "Overview", href: "/platform" },
    { label: "Evaluations", href: "/platform/evaluations" },
    { label: "Tracing", href: "/platform/tracing" },
    { label: "Memory", href: "/platform/memory" },
  ],
  Company: [
    { label: "About", href: "/company" },
    { label: "Founders", href: "/founders" },
    { label: "Blog", href: "/blog" },
  ],
  Resources: [
    { label: "Documentation", href: "/platform" },
    { label: "Changelog", href: "/company" },
    { label: "Status", href: "/company" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-md bg-accent flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2 7L7 2L12 7L7 12L2 7Z"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <circle cx="7" cy="7" r="1.5" fill="white" />
                </svg>
              </div>
              <span className="font-display font-bold text-base tracking-tight text-foreground">
                Vektor
              </span>
            </Link>
            <p className="text-sm text-foreground-dim max-w-[220px] leading-relaxed">
              AI infrastructure for teams building reliable agent systems.
            </p>
            <div className="flex items-center gap-1.5 mt-5">
              <div className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
              <span className="text-xs font-mono text-green">All systems operational</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-xs font-mono tracking-widest text-muted uppercase mb-4">
                {group}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground-dim hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border mt-12 pt-8">
          <p className="text-xs text-muted font-mono">
            © 2025 Vektor Technologies, Inc. · San Francisco, CA
          </p>
        </div>
      </div>
    </footer>
  );
}
