"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { ArrowLeft, Bookmark, LoaderCircle, RefreshCw, Shuffle, X } from "lucide-react";
import MovieCard from "@/components/MovieCard";
import MovieModal from "@/components/MovieModal";
import MoviePoster from "@/components/MoviePoster";
import { MOOD_CONFIG } from "@/lib/moodConfig";

function MoviesContent() {
  const searchParams = useSearchParams();
  const mood = searchParams.get("mood") || "happy";
  const genreName = searchParams.get("genre") || "";
  const type = searchParams.get("type") || "genre";
  const keyword = searchParams.get("keyword") || "";
  const config = MOOD_CONFIG[mood] || MOOD_CONFIG.happy;
  const genre = config.genres.find((item) => item.name === genreName) || config.genres[0];

  const [language, setLanguage] = useState("");
  const [runtime, setRuntime] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [activeMovie, setActiveMovie] = useState(null);
  const [watchlist, setWatchlist] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem("cinemood_watchlist") || "[]");
    } catch {
      return [];
    }
  });
  const [showWatchlist, setShowWatchlist] = useState(false);

  const fetchMovies = useCallback(async (nextPage = 1, append = false) => {
    append ? setLoadingMore(true) : setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({
        genreId: String(genre.id || ""),
        keyword: keyword || genre.keyword || "",
        type: type || genre.type,
        language,
        maxRuntime: runtime,
        page: String(nextPage),
      });
      const response = await fetch(`/api/movies?${params}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "We couldn't load movies.");
      const results = data.results || [];
      setMovies((current) => append ? [...current, ...results] : results);
      setPage(nextPage);
    } catch (requestError) {
      setError(requestError.message);
      if (!append) setMovies([]);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [genre, keyword, language, runtime, type]);

  useEffect(() => {
    const timer = window.setTimeout(() => fetchMovies(1, false), 0);
    return () => window.clearTimeout(timer);
  }, [fetchMovies]);

  const toggleWatchlist = (movie) => {
    const next = watchlist.some((item) => item.id === movie.id)
      ? watchlist.filter((item) => item.id !== movie.id)
      : [...watchlist, movie];
    setWatchlist(next);
    localStorage.setItem("cinemood_watchlist", JSON.stringify(next));
  };

  const surpriseMe = () => {
    if (movies.length) setActiveMovie(movies[Math.floor(Math.random() * movies.length)]);
  };

  return (
    <main className="min-h-[calc(100vh-73px)] bg-[#0a0a0a] px-4 py-10 text-zinc-100 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-3">
          <Link href={`/mood/${mood}`} className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2.5 text-base font-semibold text-white transition hover:border-red-500 hover:bg-red-950/40">
            <ArrowLeft size={16} /> Back to genres
          </Link>
          <button type="button" onClick={() => setShowWatchlist((visible) => !visible)} className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm text-zinc-300">
            <Bookmark size={16} /> Watchlist <span className="text-red-500">{watchlist.length}</span>
          </button>
        </div>

        <div className="mt-7 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-500">{genre.name}</p>
          <h1 className="mt-2 font-[var(--font-playfair)] text-4xl font-semibold">Movies for your mood</h1>
        </div>

        <section className="mt-7 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <select aria-label="Language" value={language} onChange={(event) => setLanguage(event.target.value)} className="rounded-lg border border-white/10 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-200 outline-none focus:border-red-600">
              <option value="">Languages</option>
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="ta">Tamil</option>
              <option value="ml">Malayalam</option>
              <option value="ko">Korean</option>
            </select>
            <select aria-label="Maximum runtime" value={runtime} onChange={(event) => setRuntime(event.target.value)} className="rounded-lg border border-white/10 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-200 outline-none focus:border-red-600">
              <option value="">Runtime</option>
              <option value="120">Under 2 hours</option>
              <option value="150">Under 2.5 hours</option>
              <option value="180">Under 3 hours</option>
            </select>
            <button type="button" onClick={surpriseMe} disabled={!movies.length} className="flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold sm:ml-auto disabled:opacity-40">
              <Shuffle size={16} /> Surprise me
            </button>
          </div>
        </section>

        {showWatchlist && (
          <section className="mt-4 rounded-2xl border border-white/[0.08] bg-zinc-950 p-5">
            <h2 className="font-[var(--font-playfair)] text-xl">Your watchlist</h2>
            {watchlist.length ? (
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {watchlist.map((movie) => (
                  <article key={movie.id} className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
                    <button type="button" onClick={() => setActiveMovie(movie)} className="relative h-20 w-14 shrink-0 overflow-hidden rounded-md" aria-label={`View ${movie.title}`}>
                      <MoviePoster movie={movie} className="h-full w-full" />
                    </button>
                    <button type="button" onClick={() => setActiveMovie(movie)} className="min-w-0 flex-1 text-left">
                      <span className="block truncate text-sm font-semibold text-zinc-100">{movie.title || movie.name || "Untitled movie"}</span>
                      <span className="mt-1 block text-xs text-zinc-500">{movie.release_date?.slice(0, 4) || movie.first_air_date?.slice(0, 4) || "Year unavailable"}</span>
                    </button>
                    <button type="button" onClick={() => toggleWatchlist(movie)} className="flex shrink-0 items-center gap-1 rounded-lg border border-white/10 px-2.5 py-2 text-xs font-semibold text-zinc-300 transition hover:border-red-500 hover:text-red-300" aria-label={`Remove ${movie.title} from watchlist`}>
                      <X size={14} /> <span className="hidden sm:inline">Remove</span>
                    </button>
                  </article>
                ))}
              </div>
            ) : <p className="mt-2 text-sm text-zinc-500">No saved movies yet.</p>}
          </section>
        )}

        {error && (
          <div className="mt-7 rounded-xl border border-red-600/30 bg-red-950/30 p-5 text-center">
            <p className="text-sm text-red-100">{error}</p>
            <button type="button" onClick={() => fetchMovies(1, false)} className="mt-4 inline-flex items-center gap-2 rounded-lg border border-red-500/50 px-4 py-2 text-sm font-semibold"><RefreshCw size={15} /> Retry</button>
          </div>
        )}

        {loading ? (
          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => <div key={index} className="aspect-[2/3] animate-pulse rounded-xl bg-zinc-900" />)}
          </div>
        ) : !error && movies.length ? (
          <>
            <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} isSaved={watchlist.some((item) => item.id === movie.id)} onToggleSave={toggleWatchlist} onSelect={setActiveMovie} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <button type="button" disabled={loadingMore} onClick={() => fetchMovies(page + 1, true)} className="rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold disabled:opacity-50">
                {loadingMore ? <><LoaderCircle size={16} className="mr-2 inline animate-spin" />Loading</> : "Load more"}
              </button>
            </div>
          </>
        ) : !error ? (
          <div className="mt-12 rounded-2xl border border-dashed border-white/10 py-14 text-center">
            <p className="font-[var(--font-playfair)] text-xl">No movies matched these filters</p>
            <p className="mt-2 text-sm text-zinc-500">Try another genre, language, or runtime.</p>
          </div>
        ) : null}
      </div>
      <MovieModal movie={activeMovie} onClose={() => setActiveMovie(null)} />
    </main>
  );
}

export default function MoviesPage() {
  return (
    <Suspense fallback={<main className="min-h-[calc(100vh-73px)] bg-[#0a0a0a]" />}>
      <MoviesContent />
    </Suspense>
  );
}
