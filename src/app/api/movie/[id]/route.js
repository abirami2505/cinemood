import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const { id } = await params;
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) {
    console.error("TMDB_READ_ACCESS_TOKEN is missing");
    return NextResponse.json({ error: "Movie details are unavailable." }, { status: 500 });
  }

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?append_to_response=videos,watch/providers`,
      { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } }
    );
    if (!response.ok) {
      console.error("TMDB movie details failed", response.status, response.statusText);
      return NextResponse.json(
        { error: "Movie details could not be loaded." },
        { status: response.status }
      );
    }
    const data = await response.json();
    const trailer = data.videos?.results?.find((video) =>
      video.site === "YouTube" && video.type === "Trailer"
    );
    const providers =
      data["watch/providers"]?.results?.IN?.flatrate ||
      data["watch/providers"]?.results?.US?.flatrate ||
      [];

    return NextResponse.json({
      runtime: data.runtime,
      tagline: data.tagline,
      trailerKey: trailer?.key || null,
      providers,
    });
  } catch {
    return NextResponse.json({ error: "Failed to load movie details" }, { status: 500 });
  }
}
