import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  TRACKS,
  getLesson,
  getTrack,
  lessonOrder,
  trackLessons,
} from "@/lib/curriculum";
import { Markdown } from "@/components/Markdown";
import { Quiz } from "@/components/Quiz";
import { LessonComplete } from "@/components/LessonComplete";
import { LessonTutor } from "@/components/LessonTutor";

export function generateStaticParams() {
  return TRACKS.flatMap((t) =>
    trackLessons(t).map((l) => ({ slug: t.slug, lesson: l.slug })),
  );
}

export function generateMetadata({
  params,
}: {
  params: { slug: string; lesson: string };
}): Metadata {
  const found = getLesson(params.slug, params.lesson);
  return { title: found ? `${found.lesson.title} · Upskill` : "Lesson · Upskill" };
}

export default function LessonPage({
  params,
}: {
  params: { slug: string; lesson: string };
}) {
  const found = getLesson(params.slug, params.lesson);
  const track = getTrack(params.slug);
  if (!found || !track) notFound();

  const { lesson, module } = found;
  const order = lessonOrder(track);
  const idx = order.indexOf(lesson.slug);
  const prev = idx > 0 ? order[idx - 1] : null;
  const next = idx < order.length - 1 ? order[idx + 1] : null;

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <nav className="text-sm text-slate-500">
        <Link href="/tracks" className="hover:underline">
          Tracks
        </Link>{" "}
        /{" "}
        <Link href={`/tracks/${track.slug}`} className="hover:underline">
          {track.title}
        </Link>
      </nav>

      <header>
        <p className="text-sm font-medium text-brand-700">{module.title}</p>
        <h1 className="mt-1 text-3xl font-extrabold">{lesson.title}</h1>
        <p className="mt-2 text-slate-500">
          {lesson.summary} · {lesson.minutes} min read
        </p>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <Markdown>{lesson.content}</Markdown>
      </div>

      <LessonTutor lessonTitle={lesson.title} />

      <Quiz questions={lesson.quiz} />

      <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-6">
        <div>
          {prev ? (
            <Link
              href={`/tracks/${track.slug}/${prev}`}
              className="text-sm font-medium text-brand-700 hover:underline"
            >
              ← Previous lesson
            </Link>
          ) : (
            <span />
          )}
        </div>
        <LessonComplete trackSlug={track.slug} lessonSlug={lesson.slug} />
        <div>
          {next ? (
            <Link
              href={`/tracks/${track.slug}/${next}`}
              className="text-sm font-medium text-brand-700 hover:underline"
            >
              Next lesson →
            </Link>
          ) : (
            <Link
              href={`/tracks/${track.slug}`}
              className="text-sm font-medium text-brand-700 hover:underline"
            >
              Back to track ↑
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
