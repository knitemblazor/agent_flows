"use client";

import { useState } from "react";
import { TutorChat } from "./TutorChat";

export function LessonTutor({ lessonTitle }: { lessonTitle: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold">Stuck? Ask Mentor about this lesson</h2>
          <p className="text-sm text-slate-500">
            The tutor knows you’re on “{lessonTitle}”.
          </p>
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-lg border border-brand-600 px-3 py-1.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
        >
          {open ? "Hide tutor" : "Open tutor"}
        </button>
      </div>
      {open && (
        <div className="mt-4">
          <TutorChat
            context={`the lesson "${lessonTitle}"`}
            contextLabel={`the lesson “${lessonTitle}”`}
            compact
            suggestions={[
              `Explain "${lessonTitle}" more simply`,
              "Give me a real-world example",
              "Quiz me on this lesson",
            ]}
          />
        </div>
      )}
    </div>
  );
}
