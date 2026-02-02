"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#diferenciales", label: "Diferenciales" },
  { href: "/#proceso", label: "Proceso" },
  { href: "/#testimonios", label: "Testimonios" },
  { href: "/servicios", label: "Servicios (página)" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

/**
 * Navbar responsive: logo, enlaces y CTA.
 * Menú hamburguesa en mobile con overlay.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Navegación principal">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
        >
          MP Group
        </Link>

        {/* Desktop: enlaces + CTA */}
        <div className="hidden md:flex md:items-center md:gap-6">
          {navLinks.slice(0, 4).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground-muted hover:text-foreground transition-colors duration-[var(--duration-normal)] rounded px-2 py-1"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contacto"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors duration-[var(--duration-normal)]"
          >
            Contacto
          </Link>
        </div>

        {/* Mobile: botón menú */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-background-alt"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen(!open)}
          >
            <span className="sr-only">{open ? "Cerrar" : "Menú"}</span>
            {open ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-[height] duration-[var(--duration-normal)] ease-[var(--ease-default)] ${open ? "h-auto" : "h-0"}`}
        aria-hidden={!open}
      >
        <div className="border-t border-border bg-background px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-lg px-3 py-2 text-foreground hover:bg-background-alt"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contacto"
            className="mt-4 block rounded-lg bg-accent px-4 py-3 text-center font-medium text-white hover:bg-accent-hover"
            onClick={() => setOpen(false)}
          >
            Contacto
          </Link>
        </div>
      </div>
    </header>
  );
}
