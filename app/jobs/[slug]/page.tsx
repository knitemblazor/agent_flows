import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JOBS, getJob, jobsByCategory, trackTitle } from "@/lib/jobs";
import { getTrack } from "@/lib/curriculum";
import { EmbeddedTutor } from "@/components/EmbeddedTutor";

export function generateStaticParams() {
  return JOBS.map((job) => ({ slug: job.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const job = getJob(params.slug);
  return { title: job ? `${job.title} · Jobs · Upskill` : "Job · Upskill" };
}

export default function JobPage({ params }: { params: { slug: string } }) {
  const job = getJob(params.slug);
  if (!job) notFound();

  const related = job.tracks
    .map((slug) => getTrack(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const similar = jobsByCategory(job.category)
    .filter((j) => j.slug !== job.slug)
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <nav className="text-sm text-slate-500">
        <Link href="/jobs" className="hover:underline">
          Jobs directory
        </Link>{" "}
        / <span>{job.category}</span>
      </nav>

      <header className="rounded-3xl bg-gradient-to-br from-fuchsia-600 to-indigo-700 p-8 text-white">
        <p className="text-sm text-white/80">{job.category}</p>
        <h1 className="mt-1 text-3xl font-extrabold">{job.title}</h1>
        <p className="mt-2 max-w-2xl text-white/90">{job.blurb}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-white/20 px-3 py-1">💰 {job.salary}</span>
          <span className="rounded-full bg-white/20 px-3 py-1">📈 {job.demand} demand</span>
          <span className="rounded-full bg-white/20 px-3 py-1">🎯 {job.level}</span>
        </div>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold">Key skills</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {job.skills.map((s) => (
            <span
              key={s}
              className="rounded-lg bg-slate-100 px-3 py-1 text-sm text-slate-700"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold">Learn the skills for this role</h2>
        {related.length > 0 ? (
          <>
            <p className="mt-1 text-sm text-slate-500">
              These Upskill tracks build directly toward this career:
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {related.map((track) => (
                <Link
                  key={track.slug}
                  href={`/tracks/${track.slug}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-brand-300 hover:bg-brand-50"
                >
                  <span className="text-2xl">{track.icon}</span>
                  <span>
                    <span className="block font-semibold">{track.title}</span>
                    <span className="block text-sm text-slate-500">
                      {track.tagline}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-1 text-sm text-slate-600">
            This role sits outside our core tech tracks, but the{" "}
            <Link href="/tracks/career" className="text-brand-700 underline">
              Career & Job Readiness
            </Link>{" "}
            track (resume, portfolio, interviews) applies to any field — and the AI
            tutor below can map out a path and transferable skills for you.
          </p>
        )}
      </section>

      <EmbeddedTutor
        heading="Plan your path into this role"
        subheading={`Ask Mentor how to break into ${job.title}.`}
        context={`the career "${job.title}" (${job.category})`}
        contextLabel={`the career “${job.title}”`}
        suggestions={[
          `What's a realistic roadmap to become a ${job.title}?`,
          `What should my portfolio show for a ${job.title} role?`,
          `What interview questions are common for a ${job.title}?`,
        ]}
      />

      {similar.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-bold">Similar roles</h2>
          <div className="flex flex-wrap gap-2">
            {similar.map((s) => (
              <Link
                key={s.slug}
                href={`/jobs/${s.slug}`}
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-brand-300 hover:bg-brand-50"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
