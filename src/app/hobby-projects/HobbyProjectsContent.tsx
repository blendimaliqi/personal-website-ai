"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "~/components/ui/dialog";
import { ScrollArea } from "~/components/ui/scroll-area";
import { HobbyProject } from "@/types/hobby-project";
import { hobbyProjects } from "@/data/hobby-projects";
import { HobbyProjectCard } from "./HobbyProjectCard";
import { ExternalLink, Globe } from "lucide-react";

function HobbyProjectsContent() {
  const [selectedProject, setSelectedProject] = useState<HobbyProject | null>(
    null,
  );

  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 pt-10 sm:px-8 md:pt-14">
      <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-[600px]">
          <p className="sk-hand -rotate-1 text-[19px] text-[var(--sk-accent)]">
            built for businesses, friends &amp; curiosity
          </p>
          <h1 className="sk-serif mt-1 text-[clamp(38px,5vw,56px)] leading-[1.05] text-[var(--sk-ink)]">
            Projects &amp; experiments.
          </h1>
          <p className="mt-3.5 text-base leading-relaxed text-[var(--sk-graphite)] sm:text-[17px]">
            Things I&apos;ve designed and built outside my day job — from
            AI-powered try-on platforms and Norwegian client websites to Chrome
            extensions and SaaS tools.
          </p>
        </div>

        <div>
          <p className="sk-hand text-[52px] font-bold leading-[0.86] text-[var(--sk-ink)]">
            {hobbyProjects.length}
          </p>
          <p className="sk-hand mt-1 -rotate-2 text-[17px] text-[var(--sk-accent)]">
            shipped
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {hobbyProjects.map((project: HobbyProject, index: number) => (
          <HobbyProjectCard
            key={project.title}
            project={project}
            index={index}
            onClick={() => setSelectedProject(project)}
          />
        ))}
      </div>

      <Dialog
        open={selectedProject !== null}
        onOpenChange={() => setSelectedProject(null)}
      >
        <DialogContent className="max-w-2xl rounded-2xl border-[var(--sk-rule)] bg-[var(--sk-sheet)] text-[var(--sk-ink)]">
          <DialogHeader>
            <div className="flex items-center gap-4">
              {selectedProject && (
                <div className="sk-photo-frame relative h-16 w-16 shrink-0 -rotate-2 overflow-hidden rounded-xl bg-[#FAF9F6]">
                  <Image
                    src={selectedProject.logo}
                    alt={`${selectedProject.title} logo`}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              )}
              <div className="text-left">
                <DialogTitle className="sk-serif text-[28px] leading-tight text-[var(--sk-ink)]">
                  {selectedProject?.title}
                </DialogTitle>
                <DialogDescription className="sk-hand mt-0.5 text-[16px] text-[var(--sk-accent)]">
                  {selectedProject?.description}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <ScrollArea className="mt-3 max-h-[58vh] pr-3">
            <div className="whitespace-pre-wrap text-[15px] leading-relaxed text-[var(--sk-ink)]/90">
              {selectedProject?.content.trim()}
            </div>

            <div className="mt-7 border-t border-dashed border-[var(--sk-rule)] pt-5">
              <h3 className="sk-hand mb-3 text-[17px] text-[var(--sk-accent)]">
                Technologies used
              </h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--sk-ink)]">
                {selectedProject?.technologies.split(",").map((tech, idx) => (
                  <li key={idx} className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="sk-organic-dot bg-[var(--sk-teal)]"
                    />
                    <span>{tech.trim()}</span>
                  </li>
                ))}
              </ul>
            </div>

            {(selectedProject?.chromeStoreUrl ||
              selectedProject?.websiteUrl) && (
              <div className="mt-6 flex flex-wrap gap-3 pb-2">
                {selectedProject.chromeStoreUrl && (
                  <a
                    href={selectedProject.chromeStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sk-pill-primary px-5 py-2.5 text-sm"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Chrome Web Store</span>
                  </a>
                )}
                {selectedProject.websiteUrl && (
                  <a
                    href={selectedProject.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sk-pill-primary px-5 py-2.5 text-sm"
                  >
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    <span>Visit live site</span>
                  </a>
                )}
              </div>
            )}
          </ScrollArea>

          <div className="mt-2 flex justify-end">
            <DialogClose asChild>
              <button
                type="button"
                className="sk-pill-outline px-5 py-2 text-sm"
              >
                Close
              </button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default HobbyProjectsContent;
