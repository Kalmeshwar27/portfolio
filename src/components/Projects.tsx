import { projects } from "@/data/content";
import { SectionEyebrow } from "@/components/About";
import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/SpotlightCard";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="px-6 py-28 lg:pl-40 lg:pr-24">
      <Reveal>
        <SectionEyebrow index="03" label="Deploy" />

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {featured.map((project) => (
            <SpotlightCard
              key={project.name}
              className="group relative overflow-hidden rounded-sm border border-ink-line bg-ink-surface/40 p-6 transition-colors duration-200 hover:border-signal/40"
            >
              <div className="absolute inset-x-0 top-0 h-[3px] bg-ink-line transition-colors duration-200 group-hover:bg-signal" />
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-xl text-paper">
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noreferrer" className="hover:text-signal">
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                {project.name === "SpendWise" && (
                  <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-signal/30 bg-signal/10 px-2.5 py-1 text-[11px] text-signal">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
                    </span>
                    In progress
                  </span>
                )}
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-paper-muted">
                {project.description}
              </p>
              <ul className="mt-4 space-y-2">
                {project.points.map((point, idx) => (
                  <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-paper-dim">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-line" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-ink-line pt-4 font-mono text-xs text-paper-dim">
                {project.stack}
              </p>
            </SpotlightCard>
          ))}
        </div>

        {rest.length > 0 && (
          <div className="mt-16">
            <p className="text-sm text-paper-dim">Also shipped</p>
            <ul className="mt-4 divide-y divide-ink-line border-y border-ink-line">
              {rest.map((project) => (
                <li key={project.name} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                  <span className="text-paper">
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noreferrer" className="hover:text-signal">
                        {project.name}
                      </a>
                    ) : (
                      project.name
                    )}
                  </span>
                  <span className="text-sm text-paper-dim">{project.description}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Reveal>
    </section>
  );
}
