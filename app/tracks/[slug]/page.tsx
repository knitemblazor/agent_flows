import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TRACKS, getTrack } from "@/lib/curriculum";
import { TrackDetail } from "@/components/TrackDetail";

export function generateStaticParams() {
  return TRACKS.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const track = getTrack(params.slug);
  return { title: track ? `${track.title} · Upskill` : "Track · Upskill" };
}

export default function TrackPage({ params }: { params: { slug: string } }) {
  const track = getTrack(params.slug);
  if (!track) notFound();
  return <TrackDetail track={track} />;
}
