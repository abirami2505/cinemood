"use client";

import { Bookmark, Star } from "lucide-react";
import MoviePoster from "@/components/MoviePoster";

export default function MovieCard({ movie, isSaved, onToggleSave, onSelect }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-900/70 transition duration-300 hover:-translate-y-1 hover:border-red-600/40 hover:shadow-[0_18px_50px_rgba(0,0,0,.45)]">
      <button
        type="button"
        onClick={() => onSelect(movie)}
        className="relative block aspect-[2/3] w-full overflow-hidden"
        aria-label={`View details for ${movie.title}`}
      >
        <MoviePoster movie={movie} className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]" />
        <span className="absolute left-2 top-2 flex items-center gap-1 rounded-md bg-black/80 px-2 py-1 text-xs font-semibold text-amber-400 backdrop-blur">
          <Star size={13} fill="currentColor" /> {Number(movie.vote_average || 0).toFixed(1)}
        </span>
      </button>
      <div className="p-3">
        <h3 className="truncate text-sm font-semibold text-zinc-100">{movie.title || movie.name || "Untitled movie"}</h3>
        <p className="mt-1 text-xs text-zinc-500">{movie.release_date?.slice(0, 4) || movie.first_air_date?.slice(0, 4) || "Year unavailable"}</p>
        <button
          type="button"
          onClick={() => onToggleSave(movie)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 py-2 text-xs font-semibold text-zinc-300 transition hover:border-red-600/50 hover:text-white"
        >
          <Bookmark size={14} fill={isSaved ? "currentColor" : "none"} />
          {isSaved ? "Saved" : "Add to watchlist"}
        </button>
      </div>
    </article>
  );
}
