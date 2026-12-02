"use client";

import { useEffect, useState } from "react";
import { Clock, LoaderCircle, Tv, X } from "lucide-react";

export default function MovieModal({ movie, onClose }) {
  const [details, setDetails] = useState(null);
  const movieId = movie?.id;
  const loading = Boolean(movieId && details?.movieId !== movieId);

  useEffect(() => {
    if (!movieId) return;
    let active = true;
    fetch(`/api/movie/${movieId}`)
      .then((res) => res.json())
      .then((data) => {
        if (active) setDetails({ ...data, movieId });
      })
      .catch(() => {
        if (active) setDetails({ movieId, providers: [] });
      });

    return () => {
      active = false;
    };
  }, [movieId]);

  if (!movie) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md" role="dialog" aria-modal="true">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-zinc-950 p-5 shadow-2xl sm:p-6">
        <button type="button" onClick={onClose} className="absolute right-4 top-4 rounded-full bg-slate-800 p-2" aria-label="Close">
          <X size={20} />
        </button>
        <h2 className="pr-10 text-2xl font-bold">{movie.title}</h2>
        {details?.movieId === movie.id && details?.tagline && <p className="mt-1 italic text-slate-400">{details.tagline}</p>}
        <div className="mt-3 flex gap-4 text-sm text-slate-400">
          <span>{movie.release_date?.slice(0, 4) || "N/A"}</span>
          {!loading && details?.runtime && <span className="flex items-center gap-1"><Clock size={15} /> {details.runtime} min</span>}
        </div>
        {details?.movieId === movie.id && details?.trailerKey && (
          <div className="mt-5 aspect-video overflow-hidden rounded-xl bg-black">
            <iframe className="h-full w-full" src={`https://www.youtube.com/embed/${details.trailerKey}`} title={`${movie.title} trailer`} allowFullScreen />
          </div>
        )}
        <p className="mt-5 leading-7 text-slate-300">{movie.overview || "No overview available."}</p>
        <div className="mt-5 border-t border-slate-800 pt-4">
          <h3 className="flex items-center gap-2 text-sm font-bold"><Tv size={17} /> Where to watch</h3>
          {details?.movieId === movie.id && details?.providers?.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {details.providers.map((provider) => (
                <span key={provider.provider_id} className="rounded-full border border-slate-700 px-3 py-1 text-xs">{provider.provider_name}</span>
              ))}
            </div>
          ) : (
            loading ? (
              <p className="mt-3 flex items-center gap-2 text-sm text-slate-400"><LoaderCircle size={15} className="animate-spin" /> Loading providers</p>
            ) : (
              <p className="mt-2 text-sm text-slate-500">
                Streaming information unavailable.{" "}
                <a
                  href={`https://www.justwatch.com/in/search?q=${encodeURIComponent(movie.title || movie.name || "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-red-400 underline underline-offset-2 hover:text-red-300"
                >
                  Search on JustWatch
                </a>
              </p>
            )
          )}
        </div>
      </div>
    </div>
  );
}
