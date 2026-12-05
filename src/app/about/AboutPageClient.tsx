"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin } from "lucide-react";

const interests = ["Strength Training", "Playing Guitar", "Competitive Gaming"];

const coreTechnologies = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "C#",
  ".NET",
  "React Native",
  "Flutter",
];

const AboutPageClient = () => {
  return (
    <div className="mx-auto w-full max-w-5xl pt-8 md:pt-14">
      <div className="grid gap-10 md:grid-cols-[260px_minmax(0,1fr)] md:gap-12">
        {/* Left dossier rail */}
        <aside className="flex flex-col items-start gap-6">
          <div className="relative h-28 w-28 overflow-hidden rounded-md border border-border sm:h-32 sm:w-32">
            <Image
              fill
              src="/blendi.jpg"
              alt="Portrait of Blendi Maliqi"
              className="object-cover"
              style={{ objectPosition: "15% center" }}
              sizes="128px"
              priority
            />
          </div>

          <dl className="w-full space-y-4 border-t border-border pt-5 text-sm">
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                Location
              </dt>
              <dd className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-foreground">
                <MapPin className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                <span>Oslo, Norway</span>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                Current role
              </dt>
              <dd className="mt-0.5 font-medium text-foreground">
                Fullstack Developer, Multiconsult
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                Side venture
              </dt>
              <dd className="mt-0.5 font-medium text-foreground">
                Co-founder, SB Solutions
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                Education
              </dt>
              <dd className="mt-0.5 font-medium text-foreground">
                Informatics, Østfold University College
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted-foreground">Email</dt>
              <dd className="mt-1">
                <a
                  href="mailto:blendi.maliqi93@gmail.com"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm font-mono text-xs text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>blendi.maliqi93@gmail.com</span>
                </a>
              </dd>
            </div>
          </dl>
        </aside>

        {/* Right editorial column */}
        <div className="min-w-0">
          <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl">
            Blendi Maliqi
          </h1>
          <p className="mt-2 text-base text-muted-foreground sm:text-lg">
            Fullstack Software Developer
          </p>

          <div className="mt-8 space-y-4 text-base leading-relaxed text-foreground/90">
            <p>
              I am a software developer based in Oslo. I work fullstack with a
              particular focus on frontend engineering. Currently employed at
              Multiconsult, and co-founder of SB Solutions on the side. I hold a
              degree in Informatics from Østfold University College.
            </p>
            <p>
              My day-to-day spans React and TypeScript on the web, Flutter and
              React Native on mobile, and .NET and Azure on the backend. I enjoy
              working closely with product teams and taking ownership of
              features from architecture through delivery.
            </p>
          </div>

          <div className="mt-10 divide-y divide-border border-y border-border">
            <section className="grid gap-2 py-5 sm:grid-cols-[150px_minmax(0,1fr)] sm:items-baseline sm:gap-6">
              <h2 className="font-display text-sm font-semibold text-foreground">
                Key tools
              </h2>
              <p className="text-sm leading-relaxed text-foreground">
                {coreTechnologies.join(" · ")}
              </p>
            </section>

            <section className="grid gap-2 py-5 sm:grid-cols-[150px_minmax(0,1fr)] sm:items-baseline sm:gap-6">
              <h2 className="font-display text-sm font-semibold text-foreground">
                Outside work
              </h2>
              <p className="text-sm leading-relaxed text-foreground">
                {interests.join(" · ")}
              </p>
            </section>
          </div>

          <div className="mt-7">
            <Link
              href="/works"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm py-1.5 text-sm font-medium text-primary transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span>Read full work history</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPageClient;
