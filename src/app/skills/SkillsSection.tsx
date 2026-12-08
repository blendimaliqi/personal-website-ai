import React from "react";
import { detailedSkillCategories as skillCategories } from "~/data/skills";
import { SketchDivider } from "~/components/sketch/SketchDecorations";

export const SkillsSection: React.FC = () => {
  const totalSkills = skillCategories.reduce(
    (sum, cat) => sum + cat.skills.length,
    0,
  );

  return (
    <section
      className="mx-auto w-full max-w-[1176px] px-5 pt-10 sm:px-8 md:pt-14"
      aria-labelledby="skills-heading"
    >
      {/* Header + Oversized Kalam figures (Sketchd Courses Matrix layout) */}
      <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-[560px]">
          <p className="sk-hand -rotate-1 text-[19px] text-[var(--sk-accent)]">
            grouped by daily depth
          </p>
          <h1
            id="skills-heading"
            className="sk-serif mt-1 text-[clamp(38px,5vw,56px)] leading-[1.05] text-[var(--sk-ink)]"
          >
            Skills &amp; toolkit.
          </h1>
          <p className="mt-3.5 text-base leading-relaxed text-[var(--sk-graphite)] sm:text-[17px]">
            Fullstack experience across backend, frontend, AI, cloud, and mobile,
            mapped from primary daily tools to supporting technologies.
          </p>
        </div>

        <dl className="flex flex-wrap items-end gap-9 sm:gap-12">
          <div>
            <dt className="sk-hand text-[clamp(46px,5.2vw,68px)] font-bold leading-[0.88] text-[var(--sk-ink)]">
              {skillCategories.length}
            </dt>
            <dd className="sk-hand mt-1.5 -rotate-2 text-[18px] text-[var(--sk-accent)]">
              domains
            </dd>
          </div>
          <div>
            <dt className="sk-hand text-[clamp(46px,5.2vw,68px)] font-bold leading-[0.88] text-[var(--sk-ink)]">
              {totalSkills}
            </dt>
            <dd className="sk-hand mt-1.5 rotate-1 text-[18px] text-[var(--sk-accent)]">
              skills
            </dd>
          </div>
        </dl>
      </div>

      {/* Desktop matrix column headings */}
      <div className="mb-5 hidden grid-cols-[200px_repeat(3,minmax(0,1fr))] gap-6 lg:grid">
        <div />
        <div>
          <p className="sk-serif text-[20px] text-[var(--sk-ink)]">Primary</p>
          <p className="font-serif text-[13.5px] italic text-[var(--sk-graphite)]">
            daily driver &amp; deep ownership
          </p>
        </div>
        <div>
          <p className="sk-serif text-[20px] text-[var(--sk-ink)]">Confident</p>
          <p className="font-serif text-[13.5px] italic text-[var(--sk-graphite)]">
            shipped reliably in production
          </p>
        </div>
        <div>
          <p className="sk-serif text-[20px] text-[var(--sk-ink)]">Familiar</p>
          <p className="font-serif text-[13.5px] italic text-[var(--sk-graphite)]">
            used in projects &amp; tooling
          </p>
        </div>
      </div>

      <div className="space-y-10">
        {skillCategories.map((category, idx) => {
          const primarySkills = category.skills.filter(
            (s) => s.level === "Expert",
          );
          const confidentSkills = category.skills.filter(
            (s) => s.level === "Advanced",
          );
          const familiarSkills = category.skills.filter(
            (s) => s.level === "Intermediate" || s.level === "Beginner",
          );

          return (
            <div key={category.name}>
              <SketchDivider
                color={category.color}
                seed={idx}
                className="mb-6"
              />

              <div className="grid gap-6 lg:grid-cols-[200px_repeat(3,minmax(0,1fr))] lg:gap-6">
                <div>
                  <h2 className="sk-serif text-[24px] leading-snug text-[var(--sk-ink)]">
                    {category.name}
                  </h2>
                  <p className="mt-1 font-serif text-sm italic text-[var(--sk-graphite)]">
                    {category.skills.length} skills
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--sk-graphite)]">
                    {category.description}
                  </p>
                </div>

                {/* Primary */}
                <div>
                  <p className="mb-2 font-serif text-sm italic text-[var(--sk-graphite)] lg:hidden">
                    Primary
                  </p>
                  <ul className="space-y-2">
                    {primarySkills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-start gap-2.5 text-[14.5px] font-medium leading-snug text-[var(--sk-ink)]"
                      >
                        <span
                          aria-hidden="true"
                          className="sk-organic-dot mt-[6px]"
                          style={{ backgroundColor: category.color }}
                        />
                        <span>{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Confident */}
                <div>
                  <p className="mb-2 font-serif text-sm italic text-[var(--sk-graphite)] lg:hidden">
                    Confident
                  </p>
                  <ul className="space-y-2">
                    {confidentSkills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-start gap-2.5 text-[14.5px] leading-snug text-[var(--sk-ink)]/90"
                      >
                        <span
                          aria-hidden="true"
                          className="sk-organic-dot mt-[6px] opacity-80"
                          style={{ backgroundColor: category.color }}
                        />
                        <span>{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Familiar */}
                <div>
                  <p className="mb-2 font-serif text-sm italic text-[var(--sk-graphite)] lg:hidden">
                    Familiar
                  </p>
                  <ul className="space-y-2">
                    {familiarSkills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-start gap-2.5 text-[14px] leading-snug text-[var(--sk-graphite)]"
                      >
                        <span
                          aria-hidden="true"
                          className="sk-organic-dot mt-[6px] opacity-55"
                          style={{ backgroundColor: category.color }}
                        />
                        <span>{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
