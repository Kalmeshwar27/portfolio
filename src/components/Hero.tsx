"use client";

import { useEffect, useState } from "react";
import { buildLog, profile } from "@/data/content";
import HeroBackground from "@/components/HeroBackground";

const coreStack = [
  "Java",
  "JavaScript",
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Strapi CMS",
];

function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  e.currentTarget.style.setProperty("--hx", `${x}%`);
  e.currentTarget.style.setProperty("--hy", `${y}%`);
}

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [settled, setSettled] = useState(false);
  const [revealed, setRevealed] = useState(false);
    useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setVisibleLines(buildLog.length);
      setSettled(true);
      setRevealed(true);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setVisibleLines(i);
      if (i >= buildLog.length) {
        clearInterval(interval);
        setTimeout(() => setSettled(true), 450);
        setTimeout(() => setRevealed(true), 550);
      }
    }, 340);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col overflow-hidden px-6 pt-24 lg:pl-40 lg:pr-16 lg:pt-0"
    >
      <HeroBackground />
      <div className="hero-glow" />
      <div className="grain-overlay pointer-events-none absolute inset-0" />

      <div className="relative grid flex-1 items-start gap-16 py-10 lg:items-center lg:py-0 lg:grid-cols-[1.3fr_1fr]">
        {/* Left: main content */}
        <div>
          <div
            className={`mb-8 max-w-md rounded border border-ink-line bg-ink-surface/70 px-4 py-3 font-mono text-xs leading-relaxed text-paper-muted backdrop-blur-sm transition-opacity duration-700 ${
              settled ? "opacity-60" : "opacity-100"
            }`}
          >
            {buildLog.slice(0, visibleLines).map((line, idx) => (
              <div key={idx} className={idx === visibleLines - 1 && !settled ? "text-signal" : ""}>
                <span className="text-paper-dim">$ </span>
                {line}
              </div>
            ))}
            {visibleLines === 0 && <div className="text-paper-dim">$ _</div>}
          </div>

          <h1
            className={`max-w-3xl font-display text-5xl font-medium leading-[1.05] text-paper transition-all duration-700 ease-pipeline sm:text-6xl lg:text-7xl ${
              revealed ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            {profile.name}
          </h1>
          <p
            className={`mt-4 max-w-xl font-display text-xl italic text-paper-muted transition-all delay-100 duration-700 ease-pipeline sm:text-2xl ${
              revealed ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            {profile.role}
          </p>
          <p
            className={`mt-6 max-w-lg text-balance text-base leading-relaxed text-paper-muted transition-all delay-200 duration-700 ease-pipeline sm:text-lg ${
              revealed ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            {profile.tagline}
          </p>

          <div
            className={`mt-10 flex flex-wrap items-center gap-5 transition-all delay-300 duration-700 ease-pipeline ${
              revealed ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            
            <a href="#projects"
              className="rounded border border-signal/40 bg-signal/10 px-5 py-3 text-sm font-medium text-signal transition-colors duration-200 hover:bg-signal/20"
            >
              See what I&apos;ve shipped
            </a>
            
            <a href="#contact"
              className="text-sm font-medium text-paper-muted underline decoration-ink-line decoration-1 underline-offset-4 transition-colors duration-200 hover:text-paper"
            >
              Get in touch
            </a>
            
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-paper-muted hover:text-signal">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-paper-muted hover:text-signal">
              LinkedIn
            </a>
            <a href={profile.leetcode} target="_blank" rel="noreferrer" className="text-paper-muted hover:text-signal">
              LeetCode
            </a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="text-paper-muted hover:text-signal">
              Resume (PDF)
            </a>
          </div>
        </div>

        {/* Right: status panel — fills the empty space on desktop */}
        <div
          className={`hidden rounded border border-ink-line bg-ink-surface/50 p-6 backdrop-blur-sm transition-all delay-300 duration-700 ease-pipeline lg:block ${
            revealed ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          <div className="flex items-center gap-2 text-xs text-paper-dim">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            Currently building SpendWise
          </div>

          <p className="mt-6 text-sm text-paper-dim">Core stack</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {coreStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-ink-line px-3 py-1 text-xs text-paper-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 space-y-3 border-t border-ink-line pt-6 text-sm">
            <div className="flex justify-between">
              <span className="text-paper-dim">Based in</span>
              <span className="text-paper">{profile.location}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-paper-dim">Open to</span>
              <span className="text-paper">Full-stack roles</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-paper-dim lg:flex">
        <span className="text-xs">Scroll</span>
        <span className="h-8 w-px animate-bounce bg-ink-line" />
      </div>
    </section>
  );
}