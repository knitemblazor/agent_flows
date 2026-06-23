"use client";

import { useState } from "react";
import { TutorChat } from "./TutorChat";

export function EmbeddedTutor({
  heading,
  subheading,
  context,
  contextLabel,
  suggestions,
}: {
  heading: string;
  subheading: string;
  context: string;
  contextLabel?: string;
  suggestions?: string[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold">{heading}</h2>
          <p className="text-sm text-slate-500">{subheading}</p>
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          className="shrink-0 rounded-lg border border-brand-600 px-3 py-1.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
        >
          {open ? "Hide tutor" : "Open tutor"}
        </button>
      </div>
      {open && (
        <div className="mt-4">
          <TutorChat
            context={context}
            contextLabel={contextLabel}
            suggestions={suggestions}
            compact
          />
        </div>
      )}
    </div>
  );
}
