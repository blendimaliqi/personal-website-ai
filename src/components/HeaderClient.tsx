"use client";

import React, { useState, useEffect, useRef } from "react";
import { NavMenu, navItems } from "./NavMenu";
import { ModeToggle } from "./DropMenu";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function HeaderClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (!mobileMenuOpen) {
        if (y > 160 && y > lastScrollY.current + 6) {
          setHidden(true);
        } else if (y < lastScrollY.current - 6 || y < 80) {
          setHidden(false);
        }
      }
      lastScrollY.current = y;
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        hamburgerButtonRef.current &&
        !hamburgerButtonRef.current.contains(event.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    }

    function handleEscKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        hamburgerButtonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscKey);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-[transform,background-color,border-color] duration-300 ${
        hidden && !mobileMenuOpen ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled || mobileMenuOpen
          ? "border-[var(--sk-rule)] bg-[var(--sk-paper)]/85 backdrop-blur-md [backdrop-filter:blur(14px)_saturate(1.4)]"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto grid max-w-[1176px] grid-cols-[1fr_auto] items-center gap-4 px-5 py-4 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
        {/* Brand wordmark (left) */}
        <div className="justify-self-start">
          <Link
            href="/"
            className="group inline-flex items-baseline gap-1.5 rounded-sm text-[19px] font-semibold tracking-[-0.035em] text-[var(--sk-ink)] transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--sk-paper)]"
          >
            <span>blendi</span>
            <span
              aria-hidden="true"
              className="sk-organic-dot mb-0.5 bg-[var(--sk-accent)] transition-transform duration-200 group-hover:scale-125"
            />
          </Link>
        </div>

        {/* Centered nav links (desktop) */}
        <div className="hidden justify-self-center md:block">
          <NavMenu pathname={pathname} />
        </div>

        {/* Right actions (desktop) */}
        <div className="hidden items-center gap-3 justify-self-end md:flex">
          <ModeToggle />
          <Link
            href="/contact"
            className="sk-pill-primary px-[18px] py-[9px] text-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--sk-paper)]"
          >
            Get in touch
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 justify-self-end md:hidden">
          <ModeToggle />
          <button
            ref={hamburgerButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--sk-rule)] bg-[var(--sk-sheet)] text-[var(--sk-ink)] transition-colors hover:border-[var(--sk-ink)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          ref={mobileMenuRef}
          className="border-t border-[var(--sk-rule)] bg-[var(--sk-paper)]/95 backdrop-blur-md md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-[1176px] flex-col gap-1 px-5 py-4 sm:px-8"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] ${
                    active
                      ? "bg-[var(--sk-sheet)] font-medium text-[var(--sk-ink)]"
                      : "text-[var(--sk-graphite)] hover:bg-[var(--sk-sheet)]/60 hover:text-[var(--sk-ink)]"
                  }`}
                >
                  <span>{item.title}</span>
                  {active && (
                    <span className="sk-hand text-sm text-[var(--sk-accent)]">
                      here
                    </span>
                  )}
                </Link>
              );
            })}
            <div className="mt-3 border-t border-dashed border-[var(--sk-rule)] pt-3">
              <Link
                href="/contact"
                className="sk-pill-primary w-full py-2.5 text-sm"
              >
                Get in touch
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
