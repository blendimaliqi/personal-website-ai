import React from "react";
import Link from "next/link";

function Footer() {
  return (
    <footer className="mt-auto w-full px-5 sm:px-8">
      <div className="mx-auto max-w-[1176px] border-t border-[var(--sk-rule)] py-10">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="text-sm text-[var(--sk-graphite)]">
            <span className="font-medium text-[var(--sk-ink)]">
              Blendi Maliqi.
            </span>{" "}
            Fullstack software developer in Oslo, Norway.
          </p>

          <nav
            aria-label="Footer links"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--sk-graphite)]"
          >
            <Link
              href="/works"
              className="underline decoration-[var(--sk-rule)] underline-offset-4 transition-colors hover:text-[var(--sk-ink)] hover:decoration-[var(--sk-ink)]"
            >
              Works
            </Link>
            <Link
              href="/skills"
              className="underline decoration-[var(--sk-rule)] underline-offset-4 transition-colors hover:text-[var(--sk-ink)] hover:decoration-[var(--sk-ink)]"
            >
              Skills
            </Link>
            <Link
              href="/about"
              className="underline decoration-[var(--sk-rule)] underline-offset-4 transition-colors hover:text-[var(--sk-ink)] hover:decoration-[var(--sk-ink)]"
            >
              About
            </Link>
            <a
              href="https://linkedin.com/in/blendimaliqi"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[var(--sk-rule)] underline-offset-4 transition-colors hover:text-[var(--sk-ink)] hover:decoration-[var(--sk-ink)]"
            >
              LinkedIn
            </a>
            <Link
              href="/contact"
              className="underline decoration-[var(--sk-rule)] underline-offset-4 transition-colors hover:text-[var(--sk-ink)] hover:decoration-[var(--sk-ink)]"
            >
              Get in touch
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
