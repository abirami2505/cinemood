import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MOOD_CONFIG } from "@/lib/moodConfig";
import { notFound } from "next/navigation";

export default async function MoodGenresPage({ params }) {
  const { mood } = await params;
  const config = MOOD_CONFIG[mood];
  if (!config) notFound();

  return (
    <main className="min-h-[calc(100vh-73px)] bg-[#0a0a0a] px-4 py-12 text-zinc-100 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <Link href="/mood" className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2.5 text-base font-semibold text-white transition hover:border-red-500 hover:bg-red-950/40">
          <ArrowLeft size={16} /> Back to moods
        </Link>
        <div className="mt-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-500">{config.emoji} {config.label}</p>
          <h1 className="mt-3 font-[var(--font-playfair)] text-4xl font-semibold">Choose a genre</h1>
        </div>
        <div className="mx-auto mt-9 flex max-w-3xl flex-wrap justify-center gap-3">
          {config.genres.map((genre) => (
            <Link key={`${genre.type}-${genre.name}`} href={`/movies?mood=${mood}&genre=${encodeURIComponent(genre.name)}&type=${genre.type}&${genre.keyword ? `keyword=${encodeURIComponent(genre.keyword)}&` : ""}`} className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-red-600 hover:bg-red-600 hover:text-white">
              {genre.name}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
