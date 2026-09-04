import { experience } from "@/data/content";
import { SectionEyebrow } from "@/components/About";
import Reveal from "@/components/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-28 lg:pl-40 lg:pr-24">
      <Reveal>
        <SectionEyebrow index="02" label="Build" />
        <div className="mt-10 space-y-16">
          {experience.map((job) => (
            <article
              key={job.company}
              className="grid gap-4 border-t border-ink-line pt-8 lg:grid-cols-[1fr_2fr] lg:gap-10"
            >
              <div>
                <h3 className="font-display text-2xl text-paper">{job.company}</h3>
                <p className="mt-1 text-sm text-signal">{job.role}</p>
                <p className="mt-1 text-sm text-paper-dim">{job.period}</p>
              </div>
              <ul className="space-y-3">
                {job.points.map((point, idx) => (
                  <li key={idx} className="flex gap-3 text-[15px] leading-relaxed text-paper-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-paper-dim" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
