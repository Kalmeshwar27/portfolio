import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-xs text-paper-dim">$ build failed — 404</p>
      <h1 className="font-display text-3xl text-paper"> The page you&apos;re looking for  have been moved or removed.</h1>
      <Link
        href="/"
        className="mt-2 rounded border border-signal/40 bg-signal/10 px-5 py-3 text-sm font-medium text-signal transition-colors duration-200 hover:bg-signal/20"
      >
        Back to the homepage
      </Link>
    </main>
  );
}
