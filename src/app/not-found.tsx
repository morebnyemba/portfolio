import Link from "next/link";

export default function NotFound() {
  return (
    <main className="glow flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 text-muted">That route doesn&apos;t exist — but the rest of the site does.</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background"
      >
        Back home
      </Link>
    </main>
  );
}
