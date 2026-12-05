import React from "react";
import { cn } from "~/lib/utils";

/**
 * Colored hand-drawn horizontal rule inspired by Sketchd's Courses Matrix dividers.
 */
export function SketchDivider({
  color = "var(--sk-blue)",
  className,
  seed = 0,
}: {
  color?: string;
  className?: string;
  seed?: number;
}) {
  const paths = [
    "M 2 5.2 C 180 3.2, 420 6.8, 640 4.6 C 820 3.1, 1020 6.1, 1198 4.8",
    "M 2 4.6 C 210 6.7, 390 2.9, 610 5.3 C 840 6.9, 1010 3.4, 1198 5.1",
    "M 2 5.5 C 160 4.1, 450 6.3, 700 4.2 C 910 2.9, 1060 5.9, 1198 4.4",
  ];
  const d = paths[seed % paths.length] ?? paths[0];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 10"
      preserveAspectRatio="none"
      className={cn("block h-[8px] w-full overflow-visible", className)}
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * Hand-drawn chalk underline for headlines or emphasized words.
 */
export function SketchUnderline({
  color = "var(--sk-blue)",
  className,
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 14"
      preserveAspectRatio="none"
      className={cn("block h-[10px] w-full overflow-visible", className)}
    >
      <path
        d="M 3 9.5 C 55 5.5, 145 4.2, 256 7.8"
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * Curved hand-drawn annotation arrow (like Sketchd's "look through his window" arrow).
 */
export function SketchArrow({
  className,
  direction = "down-right",
}: {
  className?: string;
  direction?: "down-right" | "down-left" | "curved-down";
}) {
  if (direction === "down-left") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 42 30"
        fill="none"
        className={cn("h-6 w-8 overflow-visible", className)}
      >
        <path
          d="M 36 3 C 30 17, 19 23, 6 24"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M 12 18 L 5 24 L 13 28"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (direction === "curved-down") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 80 70"
        fill="none"
        className={cn("h-14 w-16 overflow-visible", className)}
      >
        <path
          d="M 10 6 C 8 34, 48 30, 66 58"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M 55 56 L 67 60 L 66 47"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 28"
      fill="none"
      className={cn("h-6 w-9 overflow-visible", className)}
    >
      <path
        d="M 4 4 C 10 17, 22 22, 36 22"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M 29 16 L 37 22 L 29 26"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Slanted hand-drawn hanging tag (inspired by Sketchd's pricing tags).
 */
export function SketchTag({
  primary,
  secondary,
  className,
}: {
  primary: string;
  secondary?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative inline-flex items-center", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 210 52"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        {/* little string loop */}
        <path
          d="M 14 27 C 4 30, -3 25, -8 21"
          fill="none"
          stroke="var(--sk-stroke)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* slanted hand-drawn tag body */}
        <path
          d="M 24 8 L 201 4 C 206 4, 207 8, 207 14 L 205 40 C 205 45, 202 47, 196 47 L 23 48 C 17 48, 12 41, 7 31 C 5 27, 5 25, 7 21 C 12 13, 18 8, 24 8 Z"
          fill="color-mix(in oklab, var(--sk-paper) 75%, transparent)"
          stroke="var(--sk-stroke)"
          strokeWidth="1.4"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* eyelet hole */}
        <circle
          cx="18"
          cy="27"
          r="3.2"
          fill="var(--sk-sheet)"
          stroke="var(--sk-stroke)"
          strokeWidth="1.3"
        />
      </svg>
      <div className="relative z-10 flex items-baseline gap-2 py-2.5 pl-9 pr-5">
        <span className="sk-hand text-xl font-bold leading-none tracking-tight text-[var(--sk-ink)]">
          {primary}
        </span>
        {secondary && (
          <span className="text-xs text-[var(--sk-graphite)]">{secondary}</span>
        )}
      </div>
    </div>
  );
}

/**
 * Hand-scribbled horizontal progress bar (inspired by Sketchd's monthly credits bar).
 */
export function SketchScribbleBar({
  percent,
  label,
  className,
}: {
  percent: number;
  label?: string;
  className?: string;
}) {
  const clamped = Math.max(8, Math.min(100, percent));
  const totalWidth = 220;
  const fillWidth = Math.round((clamped / 100) * (totalWidth - 8));

  // Generate diagonal hand-hatched strokes inside the filled region
  const hatches: string[] = [];
  for (let x = 8; x < fillWidth; x += 6) {
    hatches.push(`M ${x} 13 L ${x + 4} 3`);
  }

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <p className="mb-2 text-xs font-medium text-[var(--sk-ink)]">{label}</p>
      )}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 16"
        preserveAspectRatio="none"
        className="block h-[14px] w-full overflow-visible"
      >
        <path
          d="M 8 2.2 C 68 1.5, 152 2.9, 212 2.2 C 216.5 2.2, 218.5 5, 218.2 8.2 C 218 11.6, 216 14, 211.5 13.9 C 150 14.5, 70 13.1, 8.5 13.8 C 4 13.8, 1.8 11.2, 2 8 C 2.2 4.8, 4.2 2.2, 8 2.2 Z"
          fill="none"
          stroke="var(--sk-stroke)"
          strokeWidth="1.3"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={hatches.join(" ")}
          fill="none"
          stroke="var(--sk-stroke)"
          strokeWidth="1.15"
          strokeLinecap="round"
          opacity="0.78"
        />
      </svg>
    </div>
  );
}

/**
 * 6 floating colored chalk engineering doodles positioned around the Hero margins,
 * directly evoking Sketchd's floating physics/math/music hero sketches.
 */
export function HeroChalkDoodles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 mx-auto hidden h-full max-w-[1340px] overflow-hidden lg:block"
    >
      {/* Top-left: Blue parabolic / architecture arc */}
      <svg
        viewBox="0 0 110 80"
        fill="none"
        className="absolute left-6 top-16 h-20 w-28 opacity-80 xl:left-10"
        style={{ color: "var(--sk-blue)" }}
      >
        <path
          d="M 8 66 Q 48 -6 94 56 M 6 66 L 98 55"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="sk-doodle-path"
          style={{ animationDelay: "0.25s" }}
        />
        <circle
          cx="94"
          cy="55"
          r="3.5"
          stroke="currentColor"
          strokeWidth="1.5"
          className="sk-doodle-path"
          style={{ animationDelay: "0.55s" }}
        />
      </svg>

      {/* Mid-left: Yellow code brackets / pulse wave */}
      <svg
        viewBox="0 0 110 56"
        fill="none"
        className="absolute left-20 top-[44%] h-14 w-28 opacity-80 xl:left-28"
        style={{ color: "var(--sk-yellow)" }}
      >
        <path
          d="M 8 28 L 24 28 L 30 12 L 38 44 L 46 12 L 54 44 L 62 12 L 70 44 L 76 28 L 98 28"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="sk-doodle-path"
          style={{ animationDelay: "0.5s" }}
        />
      </svg>

      {/* Bottom-left: Purple triple wave / streaming signals */}
      <svg
        viewBox="0 0 110 74"
        fill="none"
        className="absolute bottom-14 left-10 h-16 w-28 opacity-75 xl:left-16"
        style={{ color: "var(--sk-purple)" }}
      >
        <path
          d="M 8 18 Q 16 8, 24 18 T 40 18 T 56 18 T 72 18 T 88 18 T 102 18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="sk-doodle-path"
          style={{ animationDelay: "0.75s" }}
        />
        <path
          d="M 8 38 Q 16 28, 24 38 T 40 38 T 56 38 T 72 38 T 88 38 T 102 38"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="sk-doodle-path"
          style={{ animationDelay: "0.9s" }}
        />
        <path
          d="M 8 58 Q 16 48, 24 58 T 40 58 T 56 58 T 72 58 T 88 58 T 102 58"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="sk-doodle-path"
          style={{ animationDelay: "1.05s" }}
        />
      </svg>

      {/* Top-right: Coral wireframe triangle / geometry */}
      <svg
        viewBox="0 0 84 74"
        fill="none"
        className="absolute right-12 top-14 h-16 w-20 opacity-80 xl:right-20"
        style={{ color: "var(--sk-coral)" }}
      >
        <path
          d="M 18 12 L 16 58 L 68 62 Z M 17 47 L 28 48 L 28 59"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="sk-doodle-path"
          style={{ animationDelay: "0.4s" }}
        />
      </svg>

      {/* Mid-right: Green bar chart / system telemetry */}
      <svg
        viewBox="0 0 112 72"
        fill="none"
        className="absolute right-20 top-[42%] h-16 w-28 opacity-80 xl:right-28"
        style={{ color: "var(--sk-green)" }}
      >
        <path
          d="M 6 60 L 106 58 M 14 59 V 44 H 24 V 59 M 30 59 V 30 H 40 V 59 M 46 58 V 14 H 56 V 58 M 62 58 V 24 H 72 V 58 M 78 58 V 36 H 88 V 58"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="sk-doodle-path"
          style={{ animationDelay: "0.65s" }}
        />
      </svg>

      {/* Bottom-right: Pink axes & intersection curve */}
      <svg
        viewBox="0 0 96 76"
        fill="none"
        className="absolute bottom-14 right-12 h-16 w-24 opacity-75 xl:right-20"
        style={{ color: "var(--sk-pink)" }}
      >
        <path
          d="M 12 10 L 10 64 L 86 67 M 18 16 Q 42 46 78 58 M 18 58 Q 48 42 80 18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="sk-doodle-path"
          style={{ animationDelay: "0.95s" }}
        />
        <circle
          cx="48"
          cy="43"
          r="3.2"
          stroke="currentColor"
          strokeWidth="1.5"
          className="sk-doodle-path"
          style={{ animationDelay: "1.15s" }}
        />
      </svg>
    </div>
  );
}
