import React from "react";
import { cn } from "~/lib/utils";

interface SketchBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 0 | 1 | 2;
  tape?: boolean;
  stars?: boolean;
  tilted?: "left" | "right" | "none";
  grain?: boolean;
  strokeColor?: string;
}

const BORDER_PATHS: Record<0 | 1 | 2, string> = {
  0: "M 18 3 C 110 1.4, 290 4.2, 382 2.6 C 393 2.4, 397.6 7.5, 397.4 18 C 396.2 95, 398.4 205, 397.1 282 C 397 292.6, 392.2 297.5, 381.5 297.4 C 285 298.8, 118 295.8, 18.5 297.3 C 7.6 297.5, 2.5 292.4, 2.6 281.5 C 3.8 202, 1.8 98, 2.9 18.5 C 3 7.8, 7.8 3.2, 18 3 Z",
  1: "M 17 2.8 C 125 4.3, 275 1.3, 383 3.1 C 393.5 3.3, 397.8 8.2, 397.5 18.5 C 398.5 102, 396.1 198, 397.4 281.5 C 397.5 292, 392.4 297.2, 382 297.5 C 272 295.9, 128 298.6, 17.5 297.1 C 7.4 297, 2.3 291.8, 2.5 281 C 1.6 196, 3.9 104, 2.7 18 C 2.6 7.5, 7.5 2.7, 17 2.8 Z",
  2: "M 19 3.2 C 102 1.8, 298 3.9, 381 2.4 C 392.2 2.2, 397.4 7.4, 397.3 18.2 C 396.4 112, 398.2 190, 397 282.2 C 396.8 292.8, 391.8 297.6, 381 297.3 C 292 298.5, 108 296.1, 19 297.6 C 8 297.8, 2.8 292.5, 2.7 282 C 3.6 188, 1.7 110, 2.8 18.4 C 2.9 7.8, 8.2 3.4, 19 3.2 Z",
};

const STAR_COORDS = [
  { x: "56%", y: "8%", cls: "sk-star-b" },
  { x: "72%", y: "15%", cls: "sk-star-a" },
  { x: "84%", y: "9%", cls: "sk-star-b" },
  { x: "91%", y: "22%", cls: "sk-star-a" },
  { x: "79%", y: "28%", cls: "sk-star-b" },
  { x: "64%", y: "22%", cls: "sk-star-a" },
];

export function SketchBox({
  children,
  className,
  variant = 0,
  tape = false,
  stars = false,
  tilted = "none",
  grain = true,
  strokeColor,
  ...props
}: SketchBoxProps) {
  return (
    <div
      className={cn(
        "relative rounded-[18px] bg-[var(--sk-sheet)] text-[var(--sk-ink)] transition-transform duration-300",
        grain && "sk-sheet-grain",
        tilted === "left" && "md:-rotate-[1.2deg] md:hover:rotate-0",
        tilted === "right" && "md:rotate-[0.9deg] md:hover:rotate-0",
        className,
      )}
      {...props}
    >
      {/* Masking tape strip */}
      {tape && (
        <span
          aria-hidden="true"
          className="sk-tape pointer-events-none absolute -top-3 left-1/2 z-20 -translate-x-1/2 rotate-[4deg]"
        />
      )}

      {/* Hand-drawn organic SVG outline */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
      >
        <path
          d={BORDER_PATHS[variant]}
          fill="none"
          stroke={strokeColor ?? "var(--sk-stroke)"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Optional twinkling chalk stars (Sketchd Ultra card motif) */}
      {stars && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-36 overflow-hidden rounded-t-[18px]"
        >
          {STAR_COORDS.map((star, idx) => (
            <svg
              key={idx}
              viewBox="0 0 12 12"
              className={cn("absolute h-3 w-3 text-[var(--sk-ink)]/75", star.cls)}
              style={{ left: star.x, top: star.y }}
            >
              <path
                d="M6 1.2 V10.8 M1.2 6 H10.8"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          ))}
        </div>
      )}

      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
