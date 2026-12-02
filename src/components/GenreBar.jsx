"use client";

export default function GenreBar({ genres, selectedGenre, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Movie genres">
      {genres.map((genre) => (
        <button
          key={`${genre.type}-${genre.id}`}
          type="button"
          onClick={() => onSelect(genre)}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            selectedGenre.id === genre.id
              ? "bg-red-600 text-white shadow-[0_8px_24px_rgba(229,9,20,.18)]"
              : "border border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/20 hover:bg-white/[0.08]"
          }`}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
}
