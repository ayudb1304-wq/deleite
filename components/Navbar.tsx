"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#pain-points" },
  { label: "Services", href: "#solution" },
  { label: "Projects", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 80);
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [handleScroll]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className="fixed top-0 left-0 w-full flex items-center justify-between"
      style={{
        zIndex: "var(--z-navbar)" as unknown as number,
        height: undefined,
        background: scrolled ? "var(--color-primary)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "var(--shadow-md)" : "none",
        transition: "background 0.4s ease, box-shadow 0.4s ease",
      }}
    >
      <nav className="container-grid flex items-center justify-between w-full h-16 md:h-[72px]">
        {/* Logo */}
        <a
          href="#"
          className="text-label shrink-0"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            color: "var(--color-white)",
            maxHeight: 32,
          }}
        >
          DELEITE INFINITY
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="uppercase transition-opacity duration-200 hover:opacity-80"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: 14,
                fontWeight: 400,
                letterSpacing: "0.04em",
                color: "var(--color-white)",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="navbar-cta hidden md:inline-flex items-center uppercase"
        >
          Book Consultation
        </a>

        {/* Mobile hamburger button */}
        <button
          className="md:hidden flex items-center justify-center"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          style={{ color: "var(--color-white)" }}
        >
          <Menu size={28} strokeWidth={2} />
        </button>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 flex flex-col items-center justify-center md:hidden"
          style={{
            zIndex: "var(--z-overlay)" as unknown as number,
            background: "var(--color-primary)",
            animation: "fadeIn 0.3s ease forwards",
          }}
        >
          <button
            className="absolute top-5 right-5"
            onClick={closeMenu}
            aria-label="Close menu"
            style={{ color: "var(--color-white)" }}
          >
            <X size={32} strokeWidth={2} />
          </button>

          <nav
            className="flex flex-col items-center gap-8"
            style={{
              animation: "slideUp 0.4s ease forwards",
            }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="text-h3"
                style={{ color: "var(--color-text-inverse)" }}
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={closeMenu}
              className="navbar-cta navbar-cta--mobile mt-4"
            >
              Book Consultation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
