
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: "Home", number: "01" },
    { href: "/projects", label: "Projects", number: "02" },
    { href: "/about", label: "About", number: "03" },
    { href: "/spotify", label: "Spotify", number: "04" },
  ];

  return (
    <header className="site-header-v2">
      <Link href="/" className="site-logo-v2">
        SELIM<span>.</span>
      </Link>

      <nav className="site-nav-v2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={(link.href === "/spotify" ? pathname.startsWith("/spotify") : pathname === link.href) ? "active" : ""}
          >
            <span>{link.number}</span>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="site-header-right">
        <ThemeToggle />
      </div>

      <div className="site-mobile-controls">
        <ThemeToggle />
        <button
          type="button"
          className="site-menu-button"
          aria-label="Menüyü aç veya kapat"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
      </div>

      {menuOpen && (
        <nav className="site-mobile-menu">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={(link.href === "/spotify" ? pathname.startsWith("/spotify") : pathname === link.href) ? "active" : ""}
            >
              <span>{link.number}</span>
              {link.label}
              <span className="mobile-menu-arrow">↗</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
