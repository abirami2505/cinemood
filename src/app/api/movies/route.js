import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) {
    console.error("TMDB_READ_ACCESS_TOKEN is missing");
    return NextResponse.json(
      { error: "The movie service is not configured. Please try again later." },
      { status: 500 }
    );
  }

  const genreId = searchParams.get("genreId");
  const keyword = searchParams.get("keyword");
  const type = searchParams.get("type") || "genre";
  const language = searchParams.get("language") || "";
  const maxRuntime = searchParams.get("maxRuntime") || "";
  const page = searchParams.get("page") || "1";

  const url = new URL("https://api.themoviedb.org/3/discover/movie");
  url.searchParams.set("include_adult", "false");
  url.searchParams.set("sort_by", "popularity.desc");
  url.searchParams.set("vote_count.gte", "50");
  url.searchParams.set("page", page);
  if (type === "keyword" && keyword) {
    const keywordUrl = new URL("https://api.themoviedb.org/3/search/keyword");
    keywordUrl.searchParams.set("query", keyword);

    const keywordResponse = await fetch(keywordUrl.toString(), {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!keywordResponse.ok) {
      console.error("TMDB keyword lookup failed", keywordResponse.status);
      return NextResponse.json(
        { error: "TMDB keyword lookup failed. Please retry." },
        { status: keywordResponse.status }
      );
    }
    const keywordData = await keywordResponse.json();
    const exactMatch = keywordData.results?.find(
      (item) => item.name.toLowerCase() === keyword.toLowerCase()
    );
    if (!exactMatch) {
      return NextResponse.json({ error: "No matching keyword found" }, { status: 404 });
    }
    url.searchParams.set("with_keywords", String(exactMatch.id));
  } else if (genreId) {
    url.searchParams.set("with_genres", genreId);
  }
  if (language) url.searchParams.set("with_original_language", language);
  url.searchParams.set("with_runtime.gte", "40");
  if (["120", "150", "180"].includes(maxRuntime)) {
    url.searchParams.set("with_runtime.lte", maxRuntime);
  }

  try {
    const response = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      next: { revalidate: 3600 },
    });
    if (!response.ok) {
      console.error("TMDB discover failed", response.status, response.statusText);
      return NextResponse.json(
        {
          error: response.status === 401
            ? "TMDB authentication failed. The Read Access Token may be invalid."
            : "TMDB could not load movies. Please retry.",
        },
        { status: response.status }
      );
    }
    return NextResponse.json(await response.json());
  } catch (error) {
    console.error("TMDB server request failed", error);
    return NextResponse.json(
      { error: "The movie service is unavailable. Please retry." },
      { status: 500 }
    );
  }
}
