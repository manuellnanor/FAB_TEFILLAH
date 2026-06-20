"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/site-pages";

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 36);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const transparent = overlay && !scrolled;

  return (
    <header
      className={`site-header ${overlay ? "hero-header" : "inner-header"} ${
        transparent ? "is-transparent" : "is-scrolled"
      } ${menuOpen ? "has-open-menu" : ""}`}
    >
      <Link className="brand" href="/" aria-label="FAB Properties home">
        <Image
          src={transparent ? "/fab-logo-white.svg" : "/fab-logo-black.svg"}
          alt="FAB Tefillah Enterprises"
          width={220}
          height={48}
          priority
        />
      </Link>

      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) =>
          item.children ? (
            <div className="desktop-nav-group" key={item.label}>
              <Link href={item.href}>
                <span>{item.label}</span>
                <span className="nav-chevron" aria-hidden="true" />
              </Link>
              <div className="desktop-submenu">
                {item.children.map((child) => (
                  <Link href={child.href} key={child.label}>
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <Link href={item.href} key={item.label}>
              {item.label}
            </Link>
          ),
        )}
      </nav>

      <Link className="header-cta" href="/contact">
        Schedule a visit <span aria-hidden="true">↗</span>
      </Link>

      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          className="mobile-menu-panel"
          id="mobile-navigation"
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
        >
          {navigation.map((item) =>
            item.children ? (
              <div className="mobile-menu-group" key={item.label}>
                <Link href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </Link>
                <ul>
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <Link
                        href={child.href}
                        onClick={() => setMenuOpen(false)}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <Link
                className={
                  item.label === "Contact Us"
                    ? "mobile-contact"
                    : "mobile-home"
                }
                href={item.href}
                key={item.label}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
