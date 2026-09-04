"use client";

import { useEffect, useState } from "react";
import { pipelineStages } from "@/data/content";

export default function PipelineRail() {
  const [activeId, setActiveId] = useState(pipelineStages[0].id);

  useEffect(() => {
    const sections = pipelineStages
      .map((stage) => document.getElementById(stage.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop rail */}
      <nav
        aria-label="Page sections"
        className="fixed left-8 top-0 z-30 hidden h-screen items-center lg:flex"
      >
        <div className="relative flex flex-col gap-10 py-10">
          <div className="rail-track absolute left-[7px] top-0 h-full w-px" aria-hidden />
          {pipelineStages.map((stage) => {
            const isActive = stage.id === activeId;
            return (
              <a
                key={stage.id}
                href={`#${stage.id}`}
                className="group relative flex items-center gap-4"
              >
                <span
                  className={`relative z-10 block h-[15px] w-[15px] shrink-0 rounded-full border transition-colors duration-300 ease-pipeline ${
                    isActive
                      ? "border-signal bg-signal shadow-[0_0_0_4px_rgba(94,234,212,0.15)]"
                      : "border-ink-line bg-ink-surface group-hover:border-paper-dim"
                  }`}
                  aria-hidden
                />
                <span
                  className={`text-sm transition-all duration-300 ease-pipeline ${
                    isActive
                      ? "translate-x-0 text-paper opacity-100"
                      : "-translate-x-1 text-paper-dim opacity-0 group-hover:translate-x-0 group-hover:opacity-70"
                  }`}
                >
                  <span className="mr-2 text-paper-muted">{stage.index}</span>
                  {stage.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* Mobile top progress line */}
      <nav
        aria-label="Page sections"
        className="fixed inset-x-0 top-0 z-30 flex items-center gap-1 bg-ink/90 px-4 py-3 backdrop-blur lg:hidden"
      >
        {pipelineStages.map((stage) => (
          <a
            key={stage.id}
            href={`#${stage.id}`}
            aria-label={stage.label}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              stage.id === activeId ? "bg-signal" : "bg-ink-line"
            }`}
          />
        ))}
      </nav>
    </>
  );
}
