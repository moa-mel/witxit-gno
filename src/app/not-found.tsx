import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-5 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand text-xl font-bold text-white">
        w
      </div>
      <h1 className="mt-6 text-2xl font-bold text-ink">Page not found</h1>
      <p className="mt-2 text-muted">
        The page you’re looking for doesn’t exist.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
      >
        Back home
      </Link>
    </main>
  );
}
