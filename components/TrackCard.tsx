"use client";

import Link from "next/link";
import type { Track } from "@/lib/types";
import { trackLessons } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";
import { ProgressBar } from "./ProgressBar";

export function TrackCard({ track }: { track: Track }) {
  const { hydrated, completedCount } = useProgress();
  const total = trackLessons(track).length;
  const done = hydrated ? completedCount(track.slug) : 0;

  return (
    <Link
      href={`/tracks/${track.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div
        className={`bg-gradient-to-br ${track.accent} px-5 py-6 text-white`}
      >
        <div className="text-3xl">{track.icon}</div>
        <h3 className="mt-3 text-lg font-bold leading-tight">{track.title}</h3>
        <p className="mt-1 text-sm text-white/90">{track.tagline}</p>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-sm text-slate-600">{track.description}</p>
        <div className="mt-auto space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium">
              {track.level}
            </span>
            <span>
              {hydrated ? `${done}/${total}` : `${total}`} lessons
            </span>
          </div>
          <ProgressBar value={done} total={total} />
        </div>
      </div>
    </Link>
  );
}
