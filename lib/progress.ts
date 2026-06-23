"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "upskill:progress:v1";

type ProgressMap = Record<string, string[]>; // trackSlug -> completed lesson slugs

function read(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {};
  }
}

function write(map: ProgressMap) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    // notify other hook instances in this tab
    window.dispatchEvent(new Event("upskill:progress"));
  } catch {
    /* ignore quota / privacy mode errors */
  }
}

/**
 * Tracks lesson completion in localStorage. Returns helpers plus a `hydrated`
 * flag so the UI can avoid a server/client mismatch flash.
 */
export function useProgress() {
  const [map, setMap] = useState<ProgressMap>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setMap(read());
    setHydrated(true);
    const sync = () => setMap(read());
    window.addEventListener("upskill:progress", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("upskill:progress", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isComplete = useCallback(
    (trackSlug: string, lessonSlug: string) =>
      (map[trackSlug] ?? []).includes(lessonSlug),
    [map],
  );

  const completedCount = useCallback(
    (trackSlug: string) => (map[trackSlug] ?? []).length,
    [map],
  );

  const totalCompleted = useCallback(
    () => Object.values(map).reduce((n, arr) => n + arr.length, 0),
    [map],
  );

  const setComplete = useCallback(
    (trackSlug: string, lessonSlug: string, complete: boolean) => {
      const current = read();
      const existing = new Set(current[trackSlug] ?? []);
      if (complete) existing.add(lessonSlug);
      else existing.delete(lessonSlug);
      const next = { ...current, [trackSlug]: Array.from(existing) };
      write(next);
      setMap(next);
    },
    [],
  );

  const reset = useCallback(() => {
    write({});
    setMap({});
  }, []);

  return { hydrated, isComplete, completedCount, totalCompleted, setComplete, reset };
}
