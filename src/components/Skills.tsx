import { certifications, education, skillGroups } from "@/data/content";
import { SectionEyebrow } from "@/components/About";
import Reveal from "@/components/Reveal";

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-28 lg:pl-40 lg:pr-24">
      <Reveal>
        <SectionEyebrow index="04" label="Artifacts" />

        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <h3 className="text-sm text-signal">{group.label}</h3>
              <ul className="mt-3 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-[15px] text-paper-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-10 border-t border-ink-line pt-10 sm:grid-cols-2">
          <div>
            <h3 className="text-sm text-paper-dim">Education</h3>
            <ul className="mt-3 space-y-4">
              {education.map((item) => (
                <li key={item.degree}>
                  <p className="text-paper">{item.degree}</p>
                  <p className="text-sm text-paper-muted">
                    {item.school} · {item.year}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm text-paper-dim">Certification</h3>
            <ul className="mt-3 space-y-4">
              {certifications.map((item) => (
                <li key={item.name}>
                  <p className="text-paper">{item.name}</p>
                  <p className="text-sm text-paper-muted">
                    {item.issuer} · {item.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
