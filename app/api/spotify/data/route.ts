import { NextResponse } from "next/server";
import { getValidSpotifySession, spotifyFetch } from "@/app/lib/spotify";

export const runtime = "nodejs";

type SpotifyProfile = {
  id: string;
  display_name: string | null;
  images: { url: string; width: number | null; height: number | null }[];
  followers: { total: number };
  external_urls: { spotify: string };
  country?: string;
  product?: string;
};

type SpotifyPlaylists = {
  total: number;
  items: {
    id: string;
    name: string;
    description: string | null;
    images: { url: string; width: number | null; height: number | null }[];
    tracks?: { total: number };
    items?: { total: number };
    owner: { display_name: string | null };
    external_urls: { spotify: string };
    public: boolean | null;
  }[];
};

export async function GET() {
  const session = await getValidSpotifySession();
  if (!session) return NextResponse.json({ connected: false }, { status: 200 });

  try {
    const [profile, playlists] = await Promise.all([
      spotifyFetch<SpotifyProfile>("/me", session.access_token),
      spotifyFetch<SpotifyPlaylists>("/me/playlists?limit=50", session.access_token),
    ]);
    return NextResponse.json({
      connected: true,
      profile,
      playlists: playlists.items.map((playlist) => ({
        ...playlist,
        track_count: playlist.items?.total ?? playlist.tracks?.total ?? 0,
      })),
      playlistTotal: playlists.total,
    });
  } catch {
    return NextResponse.json({ error: "Spotify hesabı bilgileri şu anda alınamadı." }, { status: 502 });
  }
}
