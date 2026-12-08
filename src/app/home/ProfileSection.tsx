"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Copy, Mail, MessageSquare } from "lucide-react";
import { Button } from "~/components/ui/button";
import { workExperiences } from "~/data/workExperiences";

interface ProfileSectionProps {
  toggleMobileChat?: (value?: boolean) => void;
}

const monthIndexes: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function getYearsOfExperience(): number {
  const earliest = workExperiences.reduce<Date | null>((min, exp) => {
    const [month = "", year = ""] = exp.startDate.trim().split(/\s+/);
    const monthIndex = monthIndexes[month.toLowerCase().slice(0, 3)];
    const yearNumber = Number(year);
    if (monthIndex === undefined || !Number.isInteger(yearNumber)) return min;
    const date = new Date(Date.UTC(yearNumber, monthIndex, 1));
    return !min || date < min ? date : min;
  }, null);

  if (!earliest) return 0;
  const today = new Date();
  let years = today.getUTCFullYear() - earliest.getUTCFullYear();
  const reachedAnniversary =
    today.getUTCMonth() > earliest.getUTCMonth() ||
    (today.getUTCMonth() === earliest.getUTCMonth() &&
      today.getUTCDate() >= earliest.getUTCDate());
  if (!reachedAnniversary) years -= 1;
  return Math.max(years, 0);
}

export function ProfileSection({ toggleMobileChat }: ProfileSectionProps) {
  const [copied, setCopied] = useState(false);
  const yearsExperience = getYearsOfExperience();

  function copyEmailToClipboard() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText("blendi.maliqi93@gmail.com");
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-border sm:h-[72px] sm:w-[72px]">
          <Image
            fill
            src="/blendi.jpg"
            alt="Portrait of Blendi Maliqi"
            className="object-cover"
            style={{ objectPosition: "15% center" }}
            sizes="72px"
            priority
          />
        </div>
        <div className="min-w-0">
          <h1
            id="hero-heading"
            className="font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-5xl"
          >
            Blendi Maliqi
          </h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-lg">
            Fullstack Developer · Oslo, Norway
          </p>
        </div>
      </div>

      <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/90 sm:text-[17px]">
        Building React, .NET, and Azure applications at Multiconsult, where our
        team standardizes internal and client-facing tools across the firm.
        Previously IT Consultant and Frontend Advocate at Omegapoint and
        Frontend Developer at Mastercard.
      </p>

      <div className="mt-7 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
        <Button asChild size="lg" className="min-h-[44px] w-full sm:w-auto">
          <Link href="/works">
            Read work history
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>

        {toggleMobileChat && (
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => toggleMobileChat(true)}
            className="min-h-[44px] w-full sm:w-auto md:hidden"
          >
            <MessageSquare className="mr-2 h-4 w-4" aria-hidden="true" />
            Ask assistant
          </Button>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
        <a
          href="mailto:blendi.maliqi93@gmail.com"
          className="inline-flex min-h-[36px] items-center gap-2 rounded-sm font-mono text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>blendi.maliqi93@gmail.com</span>
        </a>

        <button
          type="button"
          onClick={copyEmailToClipboard}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy
                className="h-3.5 w-3.5 text-muted-foreground"
                aria-hidden="true"
              />
              <span>Copy</span>
            </>
          )}
        </button>

        <span role="status" aria-live="polite" className="sr-only">
          {copied ? "Email address copied to clipboard." : ""}
        </span>
      </div>

      <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-5 text-sm">
        <div>
          <dt className="text-xs text-muted-foreground">Currently</dt>
          <dd className="mt-0.5 font-medium text-foreground">Multiconsult</dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Experience</dt>
          <dd className="tabular-nums mt-0.5 font-mono font-medium text-foreground">
            {yearsExperience}+ years
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Focus</dt>
          <dd className="mt-0.5 font-medium text-foreground">
            React · .NET · Azure
          </dd>
        </div>
      </dl>
    </div>
  );
}
