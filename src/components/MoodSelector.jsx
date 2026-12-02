"use client";

import { Laugh, Meh, CloudRain } from "lucide-react";
import { MOOD_CONFIG } from "@/lib/moodConfig";

const moodIcons = { happy: Laugh, neutral: Meh, sad: CloudRain };

export default function MoodSelector({ selectedMood, onSelect }) {
  return (
    <section aria-label="Choose your mood">
      <h2 className="mb-3 text-sm font-semibold text-slate-300">How are you feeling?</h2>
      <div className="grid grid-cols-3 gap-3">
        {Object.entries(MOOD_CONFIG).map(([key, mood]) => (
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            className={`rounded-2xl border px-3 py-5 text-center transition ${
              selectedMood === key
                ? "border-red-600 bg-red-600/10 shadow-[0_0_28px_rgba(229,9,20,.24)]"
                : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]"
            }`}
          >
            {(() => {
              const Icon = moodIcons[key];
              return <Icon className={`mx-auto ${selectedMood === key ? "text-red-500" : "text-zinc-400"}`} size={28} strokeWidth={1.7} />;
            })()}
            <span className="mt-3 block text-sm font-semibold">{mood.label}</span>
            <span className="mt-1 block text-xs text-zinc-500">{mood.description}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
