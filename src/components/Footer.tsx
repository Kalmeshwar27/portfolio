import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-ink-line px-6 py-8 text-sm text-paper-dim lg:pl-40 lg:pr-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span>
          {profile.name} — built with Next.js
        </span>
        <span>{new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
