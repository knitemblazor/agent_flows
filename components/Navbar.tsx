import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white">
            ↑
          </span>
          <span>
            Up<span className="text-brand-600">skill</span>
          </span>
        </Link>
        <div className="flex items-center gap-1 text-sm font-medium text-slate-600 sm:gap-4">
          <Link href="/tracks" className="rounded px-2 py-1 hover:text-brand-700">
            Tracks
          </Link>
          <Link href="/tracks/career" className="rounded px-2 py-1 hover:text-brand-700">
            Jobs
          </Link>
          <Link
            href="/tutor"
            className="rounded-lg bg-brand-600 px-3 py-1.5 text-white shadow-sm hover:bg-brand-700"
          >
            AI Tutor
          </Link>
        </div>
      </nav>
    </header>
  );
}
