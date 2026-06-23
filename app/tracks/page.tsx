import type { Metadata } from "next";
import { TRACKS } from "@/lib/curriculum";
import { TrackCard } from "@/components/TrackCard";

export const metadata: Metadata = {
  title: "Tracks · Upskill",
};

export default function TracksPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Career tracks</h1>
        <p className="mt-1 text-slate-500">
          Nine paths covering the skills employers are hiring for right now.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TRACKS.map((track) => (
          <TrackCard key={track.slug} track={track} />
        ))}
      </div>
    </div>
  );
}
