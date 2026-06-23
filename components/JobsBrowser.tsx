"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { JOBS, JOB_CATEGORIES, type Demand } from "@/lib/jobs";

const demandColor: Record<Demand, string> = {
  High: "bg-emerald-100 text-emerald-700",
  Medium: "bg-amber-100 text-amber-700",
  Niche: "bg-slate-100 text-slate-600",
};

export function JobsBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOBS.filter((job) => {
      if (category !== "All" && job.category !== category) return false;
      if (!q) return true;
      const haystack = (
        job.title +
        " " +
        job.category +
        " " +
        job.blurb +
        " " +
        job.skills.join(" ")
      ).toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 100+ roles, skills, or fields…"
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
        >
          <option value="All">All categories</option>
          {JOB_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <p className="text-sm text-slate-500">
        Showing <strong>{filtered.length}</strong> of {JOBS.length} roles.
      </p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((job) => (
          <Link
            key={job.slug}
            href={`/jobs/${job.slug}`}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold leading-tight">{job.title}</h3>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${demandColor[job.demand]}`}
              >
                {job.demand}
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-brand-700">{job.category}</p>
            <p className="mt-2 line-clamp-2 text-sm text-slate-600">{job.blurb}</p>
            <div className="mt-3 flex flex-wrap gap-1">
              {job.skills.slice(0, 3).map((s) => (
                <span
                  key={s}
                  className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600"
                >
                  {s}
                </span>
              ))}
            </div>
            <span className="mt-3 text-xs text-slate-400">{job.salary}</span>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 py-16 text-center text-slate-500">
          No roles match “{query}”. Try a broader term.
        </div>
      )}
    </div>
  );
}
