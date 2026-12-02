import Link from "next/link";
import { Laugh, Meh, CloudRain, ArrowRight } from "lucide-react";
import { MOOD_CONFIG } from "@/lib/moodConfig";

const icons = { happy: Laugh, neutral: Meh, sad: CloudRain };

export default function MoodPage() {
  return (
    <main className="relative min-h-[calc(100vh-73px)] bg-[#0a0a0a] px-4 py-12 text-zinc-100 sm:py-16">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(229,9,20,.10),transparent_32%)]" />
      <section className="relative mx-auto max-w-5xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-red-500">Tonight&apos;s selection</p>
        <h1 className="font-[var(--font-playfair)] text-4xl font-semibold sm:text-5xl">How are you feeling?</h1>
        <p className="mt-3 text-zinc-400">Pick your mood. Find your movie.</p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {Object.entries(MOOD_CONFIG).map(([key, mood]) => {
            const Icon = icons[key];
            return (
              <Link key={key} href={`/mood/${key}`} className="group rounded-2xl border border-white/[0.09] bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-red-600/60 hover:shadow-[0_18px_50px_rgba(229,9,20,.12)]">
                <Icon className="mx-auto text-red-500" size={38} strokeWidth={1.5} />
                <h2 className="mt-5 text-lg font-semibold">{mood.label}</h2>
                <p className="mt-2 min-h-10 text-sm leading-5 text-zinc-500">{mood.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 group-hover:text-white">
                  Choose <ArrowRight size={15} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
