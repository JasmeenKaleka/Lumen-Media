import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-cloud px-4 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-azure-600">404</p>
        <h1 className="mt-4 text-5xl font-semibold text-ink">Page not found</h1>
        <p className="mt-4 text-slate-600">This page may have moved, or the content may not be published yet.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">Return home</Link>
      </div>
    </main>
  );
}
