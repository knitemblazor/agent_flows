"use client";

import { useProgress } from "@/lib/progress";

export function LessonComplete({
  trackSlug,
  lessonSlug,
}: {
  trackSlug: string;
  lessonSlug: string;
}) {
  const { hydrated, isComplete, setComplete } = useProgress();
  const done = hydrated && isComplete(trackSlug, lessonSlug);

  return (
    <button
      type="button"
      onClick={() => setComplete(trackSlug, lessonSlug, !done)}
      className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
        done
          ? "bg-emerald-600 text-white hover:bg-emerald-700"
          : "border border-brand-600 text-brand-700 hover:bg-brand-50"
      }`}
    >
      {done ? "✓ Completed" : "Mark as complete"}
    </button>
  );
}
