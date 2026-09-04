import { profile } from "@/data/content";
import Reveal from "@/components/Reveal";
import StatCounter from "@/components/StatCounter";

export default function About() {
  return (
    <section id="about" className="px-6 py-28 lg:pl-40 lg:pr-24">
      <Reveal>
        <SectionEyebrow index="01" label="Source" />
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <p className="max-w-prose text-lg leading-relaxed text-paper sm:text-xl">
            {profile.summary}
          </p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-start border-t border-ink-line pt-6 text-sm lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            <div>
              <dt className="text-paper-dim">Based in</dt>
              <dd className="mt-1 text-paper">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-paper-dim">Focus</dt>
              <dd className="mt-1 text-paper">Full-stack, schema to screen</dd>
            </div>
            <div>
              <dt className="text-paper-dim">Certification</dt>
              <dd className="mt-1 text-paper">Full Stack Dev with Java — Tap Academy</dd>
            </div>
          </dl>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-ink-line pt-10 sm:grid-cols-4">
          <StatCounter value={1} suffix="+" label="Years in production" />
          <StatCounter value={4} suffix="+" label="Live products shipped" />
          <StatCounter value={11} suffix="" label="Projects built" />
          <StatCounter value={3} suffix="" label="Cloud platforms used" />
        </div>
      </Reveal>
    </section>
  );
}

export function SectionEyebrow({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-baseline gap-3 text-paper-dim">
      <span className="font-mono text-xs">{index}</span>
      <span className="h-px flex-1 max-w-[2.5rem] bg-ink-line" />
      <span className="text-sm">{label}</span>
    </div>
  );
}
