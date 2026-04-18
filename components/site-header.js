"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/timeline", label: "Timeline" },
  { href: "/logical-view", label: "Logical View" },
  { href: "/concepts", label: "Concepts" },
  { href: "/objects", label: "Objects" },
  { href: "/theorems", label: "Theorems" },
  { href: "/mathematicians", label: "Mathematicians" },
  { href: "/maps-context", label: "Maps & Context" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/search", label: "Search" }
];

function isActive(pathname, href) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">∞</span>
          <span>
            <strong>Mathematics Atlas</strong>
            <small>Five thousand years of the infinite</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Primary">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "nav-link nav-link-active" : "nav-link"}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
