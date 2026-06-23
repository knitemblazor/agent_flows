import Link from "next/link";
import { TRACKS, totalLessonCount } from "@/lib/curriculum";
import { jobCount } from "@/lib/jobs";
import { TrackCard } from "@/components/TrackCard";
import { OverallProgress } from "@/components/OverallProgress";

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-indigo-600 to-violet-700 px-6 py-14 text-white sm:px-12">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
            {TRACKS.length} tracks · {totalLessonCount()} lessons · {jobCount()}+ careers · 1 AI tutor
          </span>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
            Upskill for the new tech job market.
          </h1>
          <p className="mt-4 text-lg text-white/90">
            Structured, hands-on tracks across software, data, AI, cloud, security,
            and career skills — with an AI tutor that explains anything, quizzes you,
            and helps you land the role.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/tracks"
              className="rounded-xl bg-white px-5 py-2.5 font-semibold text-brand-700 shadow hover:bg-slate-100"
            >
              Browse tracks
            </Link>
            <Link
              href="/tutor"
              className="rounded-xl border border-white/40 px-5 py-2.5 font-semibold text-white hover:bg-white/10"
            >
              Talk to the AI Tutor
            </Link>
          </div>
        </div>
      </section>

      <OverallProgress />

      {/* Jobs directory callout */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold">Not sure what to aim for?</h2>
          <p className="mt-1 text-slate-600">
            Explore {jobCount()}+ careers across every field — each mapped to the
            skills and tracks that get you there.
          </p>
        </div>
        <Link
          href="/jobs"
          className="shrink-0 rounded-xl bg-brand-600 px-5 py-2.5 font-semibold text-white hover:bg-brand-700"
        >
          Browse the jobs directory →
        </Link>
      </section>

      {/* Tracks */}
      <section>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold">Career tracks</h2>
            <p className="text-slate-500">
              Pick a path or mix and match — every lesson has a quick quiz and tutor
              support.
            </p>
          </div>
          <Link
            href="/tracks"
            className="hidden text-sm font-medium text-brand-700 hover:underline sm:block"
          >
            View all →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TRACKS.map((track) => (
            <TrackCard key={track.slug} track={track} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-bold">How it works</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: "🧭",
              title: "Choose a track",
              body: "From foundations to AI agents and career prep — start where you are.",
            },
            {
              icon: "📚",
              title: "Learn by doing",
              body: "Short lessons with code, real-world context, and a quiz to lock it in.",
            },
            {
              icon: "🧑‍🏫",
              title: "Ask the AI tutor",
              body: "Stuck? Mentor explains concepts, reviews your work, and plans your path.",
            },
          ].map((s) => (
            <div key={s.title}>
              <div className="text-2xl">{s.icon}</div>
              <h3 className="mt-2 font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
