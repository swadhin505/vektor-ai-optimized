"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  {
    label: "Platform",
    href: "/platform",
    children: [
      { label: "Evaluations", href: "/platform/evaluations" },
      { label: "Tracing", href: "/platform/tracing" },
      { label: "Memory", href: "/platform/memory" },
    ],
  },
  { label: "Company", href: "/company" },
  { label: "Founders", href: "/founders" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 backdrop-blur-xl bg-background/80">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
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

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setPlatformOpen(true)}
                onMouseLeave={() => setPlatformOpen(false)}
              >
                <button
                  className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${
                    pathname.startsWith(item.href)
                      ? "text-foreground bg-surface"
                      : "text-foreground-dim hover:text-foreground hover:bg-surface"
                  }`}
                >
                  {item.label}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className={`transition-transform ${platformOpen ? "rotate-180" : ""}`}
                  >
                    <path
                      d="M2 4L6 8L10 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
                {platformOpen && (
                  <div className="absolute top-full left-0 pt-1">
                    <div className="bg-surface border border-border rounded-xl p-1.5 min-w-[180px] shadow-xl shadow-black/30">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block px-3.5 py-2 rounded-lg text-sm transition-colors ${
                            pathname === child.href
                              ? "text-foreground bg-surface-2"
                              : "text-foreground-dim hover:text-foreground hover:bg-surface-2"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                  pathname === item.href || pathname.startsWith(item.href + "/")
                    ? "text-foreground bg-surface"
                    : "text-foreground-dim hover:text-foreground hover:bg-surface"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground-dim"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M3 6H17M3 10H17M3 14H17"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-surface p-4 space-y-1">
          <Link
            href="/platform"
            className="block px-3 py-2 rounded-lg text-sm text-foreground-dim hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            Platform
          </Link>
          <Link
            href="/platform/evaluations"
            className="block px-6 py-2 rounded-lg text-sm text-foreground-dim hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            Evaluations
          </Link>
          <Link
            href="/platform/tracing"
            className="block px-6 py-2 rounded-lg text-sm text-foreground-dim hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            Tracing
          </Link>
          <Link
            href="/platform/memory"
            className="block px-6 py-2 rounded-lg text-sm text-foreground-dim hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            Memory
          </Link>
          <Link
            href="/company"
            className="block px-3 py-2 rounded-lg text-sm text-foreground-dim hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            Company
          </Link>
          <Link
            href="/founders"
            className="block px-3 py-2 rounded-lg text-sm text-foreground-dim hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            Founders
          </Link>
          <Link
            href="/blog"
            className="block px-3 py-2 rounded-lg text-sm text-foreground-dim hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            Blog
          </Link>
        </div>
      )}
    </nav>
  );
}
