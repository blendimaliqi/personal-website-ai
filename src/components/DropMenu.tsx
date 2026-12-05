"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export function ModeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Change color theme"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--sk-rule)] bg-[var(--sk-sheet)]/75 text-[var(--sk-graphite)] transition-colors hover:border-[var(--sk-ink)]/40 hover:text-[var(--sk-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--sk-paper)]"
        >
          <Sun
            className="h-[1.05rem] w-[1.05rem] rotate-0 scale-100 transition-transform duration-200 dark:-rotate-90 dark:scale-0"
            aria-hidden="true"
          />
          <Moon
            className="absolute h-[1.05rem] w-[1.05rem] rotate-90 scale-0 transition-transform duration-200 dark:rotate-0 dark:scale-100"
            aria-hidden="true"
          />
          <span className="sr-only">Change color theme</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="rounded-xl border-[var(--sk-rule)] bg-[var(--sk-sheet)] text-[var(--sk-ink)]"
      >
        <DropdownMenuItem
          className="cursor-pointer justify-between rounded-lg"
          onClick={() => setTheme("dark")}
        >
          <span>Dark</span>
          {theme === "dark" && (
            <span className="sk-hand text-xs text-[var(--sk-accent)]">on</span>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem
          className="cursor-pointer justify-between rounded-lg"
          onClick={() => setTheme("light")}
        >
          <span>Light</span>
          {theme === "light" && (
            <span className="sk-hand text-xs text-[var(--sk-accent)]">on</span>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem
          className="cursor-pointer justify-between rounded-lg"
          onClick={() => setTheme("system")}
        >
          <span>System</span>
          {theme === "system" && (
            <span className="sk-hand text-xs text-[var(--sk-accent)]">on</span>
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
