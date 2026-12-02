"use client";

import Image from "next/image";
import { Film } from "lucide-react";
import { useState } from "react";

export default function MoviePoster({ movie, className = "" }) {
  const [failedPath, setFailedPath] = useState(null);
  const hasPoster = movie.poster_path && failedPath !== movie.poster_path;
  const title = movie.title || movie.name || "Untitled movie";

  return (
    <div className={`relative overflow-hidden bg-zinc-900 ${className}`}>
      {hasPoster ? (
        <Image
          src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
          alt={`${title} poster`}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          unoptimized
          className="object-cover"
          onError={() => setFailedPath(movie.poster_path)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-800 to-zinc-950 p-4 text-center">
          <Film className="text-red-500" size={30} strokeWidth={1.5} aria-hidden="true" />
          <span className="line-clamp-3 text-sm font-medium text-zinc-300">{title}</span>
        </div>
      )}
    </div>
  );
}
