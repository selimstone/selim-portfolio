import { NextRequest, NextResponse } from "next/server";
import { getValidSpotifySession, spotifyFetch } from "@/app/lib/spotify";

export const runtime = "nodejs";

type PlaylistItems = {
  items: {
    added_at: string | null;
    item: {
      id: string;
      name: string;
      duration_ms: number;
      explicit: boolean;
      external_urls: { spotify: string };
      artists: { id: string; name: string }[];
      album: {
        name: string;
        images: { url: string; width: number | null; height: number | null }[];
      };
    } | null;
  }[];
  total: number;
};

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (!id || !/^[a-zA-Z0-9]+$/.test(id)) {
    return NextResponse.json({ error: "Geçersiz playlist." }, { status: 400 });
  }
  const session = await getValidSpotifySession();
  if (!session) return NextResponse.json({ error: "Spotify bağlantısı gerekli." }, { status: 401 });

  try {
    const result = await spotifyFetch<PlaylistItems>(
      "/playlists/" + encodeURIComponent(id) + "/items?limit=50",
      session.access_token,
    );
    return NextResponse.json({
      total: result.total,
      tracks: result.items.flatMap((entry) => entry.item ? [{
        id: entry.item.id,
        name: entry.item.name,
        duration_ms: entry.item.duration_ms,
        explicit: entry.item.explicit,
        url: entry.item.external_urls.spotify,
        artists: entry.item.artists.map((artist) => artist.name).join(", "),
        album: entry.item.album.name,
        image: entry.item.album.images[entry.item.album.images.length - 1]?.url ?? null,
      }] : []),
    });
  } catch {
    return NextResponse.json({ error: "Playlist parçaları alınamadı." }, { status: 502 });
  }
}
