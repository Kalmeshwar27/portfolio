"use client";

import { useState } from "react";
import { profile } from "@/data/content";
import { SectionEyebrow } from "@/components/About";
import Reveal from "@/components/Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available; the mailto link still works.
    }
  }

  return (
    <section id="contact" className="px-6 py-28 lg:pl-40 lg:pr-24">
      <Reveal>
        <SectionEyebrow index="05" label="Release" />

        <h2 className="mt-8 max-w-xl font-display text-3xl text-paper sm:text-4xl">
          Have something worth building? I&apos;d like to hear about it.
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="rounded border border-signal/40 bg-signal/10 px-5 py-3 text-sm font-medium text-signal transition-colors duration-200 hover:bg-signal/20"
          >
            Email me
          </a>
          <button
            onClick={handleCopy}
            className="rounded border border-ink-line px-5 py-3 text-sm text-paper-muted transition-colors duration-200 hover:border-paper-dim hover:text-paper"
          >
            {copied ? "Copied" : profile.email}
          </button>
        </div>

        <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-ink-line pt-8 text-sm">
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
          <span className="text-paper-dim">{profile.phone}</span>
        </div>
      </Reveal>
    </section>
  );
}
