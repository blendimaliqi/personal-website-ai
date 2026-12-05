"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "~/lib/utils";

export const navItems = [
  { title: "Home", href: "/" },
  { title: "Works", href: "/works" },
  { title: "Skills", href: "/skills" },
  { title: "About", href: "/about" },
];

interface NavMenuProps {
  pathname?: string;
}

export function NavMenu({ pathname: propPathname }: NavMenuProps) {
  const routerPathname = usePathname();
  const pathname = propPathname || routerPathname;

  return (
    <nav aria-label="Primary navigation">
      <ul className="flex items-center gap-1.5 lg:gap-3">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-[36px] items-center rounded-full px-3 py-1.5 text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--sk-paper)]",
                  active
                    ? "font-medium text-[var(--sk-ink)]"
                    : "text-[var(--sk-graphite)] hover:text-[var(--sk-ink)]",
                )}
              >
                {item.title}
                {active && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 60 6"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-2.5 -bottom-0.5 h-[4px] w-[calc(100%-20px)]"
                  >
                    <path
                      d="M 2 4 C 18 1.5, 42 2.2, 58 3.6"
                      fill="none"
                      stroke="var(--sk-marker)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
