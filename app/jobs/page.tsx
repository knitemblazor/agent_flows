import type { Metadata } from "next";
import { JobsBrowser } from "@/components/JobsBrowser";
import { jobCount, JOB_CATEGORIES } from "@/lib/jobs";

export const metadata: Metadata = {
  title: "Jobs directory · Upskill",
  description:
    "Explore careers across every field — each mapped to the skills and learning tracks that get you there.",
};

export default function JobsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Jobs directory</h1>
        <p className="mt-1 max-w-2xl text-slate-500">
          {jobCount()} roles across {JOB_CATEGORIES.length} fields — from software and
          AI to trades, healthcare, finance, and the arts. Each one maps to the
          skills (and Upskill tracks) that lead to it. Pick a destination, then let
          the platform build the path.
        </p>
      </div>
      <JobsBrowser />
    </div>
  );
}
