"use client";

import Link from "next/link";
import type { Track } from "@/lib/types";
import { trackLessons } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";
import { ProgressBar } from "./ProgressBar";

export function TrackDetail({ track }: { track: Track }) {
  const { hydrated, isComplete, completedCount } = useProgress();
  const total = trackLessons(track).length;
  const done = hydrated ? completedCount(track.slug) : 0;
  let lessonNumber = 0;

  return (
    <div className="space-y-8">
      <div className={`rounded-3xl bg-gradient-to-br ${track.accent} p-8 text-white`}>
        <Link href="/tracks" className="text-sm text-white/80 hover:text-white">
          ← All tracks
        </Link>
        <div className="mt-3 text-4xl">{track.icon}</div>
        <h1 className="mt-2 text-3xl font-extrabold">{track.title}</h1>
        <p className="mt-2 max-w-2xl text-white/90">{track.description}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-white/20 px-3 py-1">{track.level}</span>
          {track.roles.map((r) => (
            <span key={r} className="rounded-full bg-white/20 px-3 py-1">
              {r}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold">Track progress</span>
          <span className="text-slate-500">
            {hydrated ? done : 0}/{total} lessons
          </span>
        </div>
        <ProgressBar value={done} total={total} className="mt-2" />
      </div>

      <div className="space-y-8">
        {track.modules.map((mod, mi) => (
          <section key={mi}>
            <h2 className="mb-3 text-lg font-bold text-slate-800">
              <span className="text-slate-400">Module {mi + 1}</span> · {mod.title}
            </h2>
            <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {mod.lessons.map((lesson) => {
                lessonNumber += 1;
                const completed = hydrated && isComplete(track.slug, lesson.slug);
                return (
                  <li key={lesson.slug}>
                    <Link
                      href={`/tracks/${track.slug}/${lesson.slug}`}
                      className="flex items-center gap-4 px-5 py-4 transition hover:bg-slate-50"
                    >
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-semibold ${
                          completed
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {completed ? "✓" : lessonNumber}
                      </span>
                      <span className="flex-1">
                        <span className="block font-medium">{lesson.title}</span>
                        <span className="block text-sm text-slate-500">
                          {lesson.summary}
                        </span>
                      </span>
                      <span className="hidden shrink-0 text-xs text-slate-400 sm:block">
                        {lesson.minutes} min
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
