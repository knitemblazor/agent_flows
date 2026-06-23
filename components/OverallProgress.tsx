"use client";

import { useProgress } from "@/lib/progress";
import { totalLessonCount } from "@/lib/curriculum";
import { ProgressBar } from "./ProgressBar";

export function OverallProgress() {
  const { hydrated, totalCompleted, reset } = useProgress();
  const total = totalLessonCount();
  const done = hydrated ? totalCompleted() : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-bold">Your progress</h2>
        {done > 0 && (
          <button
            onClick={reset}
            className="text-xs text-slate-400 hover:text-rose-600"
          >
            Reset
          </button>
        )}
      </div>
      <p className="mt-1 text-sm text-slate-500">
        {done} of {total} lessons completed across all tracks.
      </p>
      <ProgressBar value={done} total={total} className="mt-3" />
    </div>
  );
}
