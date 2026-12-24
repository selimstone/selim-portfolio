"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";

type Playlist = {
  id: string;
  name: string;
  description: string | null;
  images: { url: string; width: number | null; height: number | null }[];
  track_count: number;
  external_urls: { spotify: string };
  public: boolean | null;
};
type Profile = {
  id: string;
  display_name: string | null;
  images: { url: string; width: number | null; height: number | null }[];
  followers: { total: number };
  external_urls: { spotify: string };
};
type Track = {
  id: string;
  name: string;
  duration_ms: number;
  explicit: boolean;
  url: string;
  artists: string;
  album: string;
  image: string | null;
};

function formatDuration(ms: number) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000).toString().padStart(2, "0");
  return minutes + ":" + seconds;
}

export default function SpotifyPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Playlist | null>(null);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [tracksLoading, setTracksLoading] = useState(false);
  const [query, setQuery] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/spotify/data", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Spotify verileri alınamadı.");
      setConnected(Boolean(data.connected));
      setProfile(data.profile ?? null);
      setPlaylists(data.playlists ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("error");
    if (code === "setup") setError("Spotify bağlantısı için Vercel ortam değişkenleri henüz tamamlanmadı.");
    else if (code === "oauth") setError("Spotify yetkilendirmesi tamamlanamadı. Lütfen yeniden deneyin.");
    else if (code === "token") setError("Spotify token alınamadı. Uygulama ayarlarını kontrol edin.");
    if (params.has("connected") || params.has("disconnected") || code) {
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  const openPlaylist = async (playlist: Playlist) => {
    setSelected(playlist);
    setTracks([]);
    setTracksLoading(true);
    try {
      const response = await fetch("/api/spotify/playlist?id=" + encodeURIComponent(playlist.id), { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Playlist açılamadı.");
      setTracks(data.tracks ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Playlist açılamadı.");
    } finally {
      setTracksLoading(false);
    }
  };

  const visiblePlaylists = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("tr");
    return normalized ? playlists.filter((item) => item.name.toLocaleLowerCase("tr").includes(normalized)) : playlists;
  }, [playlists, query]);

  return (
    <main className="projects-redesign spotify-page">
      <div className="background-grid" />
      <div className="background-glow" />
      <SiteHeader />

      <section className="spotify-hero">
        <div className="spotify-overline"><span /> PERSONAL LISTENING SPACE</div>
        <div className="spotify-hero-row">
          <div>
            <p className="spotify-eyebrow">MUSIC / COLLECTION / DISCOVERY</p>
            <h1>My Spotify<span>.</span></h1>
            <p className="spotify-lead">Dinlediğim müzikler, oluşturduğum listeler ve kişisel müzik arşivim.</p>
          </div>
          <div className="spotify-brand-mark" aria-hidden="true">◖))</div>
        </div>
      </section>

      {loading ? (
        <section className="spotify-state"><span className="spotify-spinner" /> Spotify hesabı kontrol ediliyor...</section>
      ) : !connected || !profile ? (
        <section className="spotify-connect-panel">
          <div className="spotify-connect-icon">◖))</div>
          <div>
            <span className="spotify-eyebrow">YOUR MUSIC, IN ONE PLACE</span>
            <h2>Spotify hesabını bağla<span>.</span></h2>
            <p>Profilini, takipçi sayını ve dinleme listelerini gerçek Spotify hesabından görüntülemek için güvenli bağlantı kur.</p>
            {error && <p className="spotify-error">{error}</p>}
            <a className="spotify-connect-button" href="/api/spotify/auth"> <span>◖))</span> Spotify ile bağlan <b>↗</b></a>
            <small>Spotify yetkilendirmesi güvenli OAuth PKCE akışıyla yapılır. Şifren bu siteyle paylaşılmaz.</small>
          </div>
        </section>
      ) : (
        <>
          <section className="spotify-profile-panel">
            <div className="spotify-profile-main">
              {profile.images?.[0]?.url ? (
                <Image src={profile.images[0].url} alt={profile.display_name ?? "Spotify profil fotoğrafı"} width={112} height={112} unoptimized className="spotify-avatar" />
              ) : <div className="spotify-avatar spotify-avatar-fallback">{(profile.display_name ?? "S").slice(0, 1).toUpperCase()}</div>}
              <div className="spotify-profile-copy">
                <span className="spotify-eyebrow">CONNECTED SPOTIFY PROFILE</span>
                <h2>{profile.display_name ?? profile.id}</h2>
                <a href={profile.external_urls.spotify} target="_blank" rel="noreferrer">Spotify profilini aç ↗</a>
              </div>
            </div>
            <div className="spotify-profile-stats">
              <div><strong>{profile.followers.total.toLocaleString("tr-TR")}</strong><span>FOLLOWERS</span></div>
              <div><strong>{playlists.length.toString().padStart(2, "0")}</strong><span>PLAYLISTS SHOWN</span></div>
            </div>
            <form action="/api/spotify/logout" method="post"><button className="spotify-disconnect" type="submit">Bağlantıyı kes</button></form>
          </section>

          <section className="spotify-library">
            <div className="spotify-section-head">
              <div><span className="spotify-eyebrow">CURATED BY ME</span><h2>My playlists<span>.</span></h2></div>
              <label className="spotify-search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Playlist ara..." /></label>
            </div>
            {error && <p className="spotify-error">{error}</p>}
            <div className="spotify-playlist-grid">
              {visiblePlaylists.map((playlist, index) => (
                <button className={"spotify-playlist-card" + (selected?.id === playlist.id ? " selected" : "")} key={playlist.id} onClick={() => void openPlaylist(playlist)}>
                  <div className="spotify-cover-wrap">
                    {playlist.images?.[0]?.url ? (
                      <Image src={playlist.images[0].url} alt={playlist.name + " kapak görseli"} fill sizes="(max-width: 700px) 45vw, (max-width: 1100px) 28vw, 220px" unoptimized />
                    ) : <div className="spotify-cover-fallback">♫</div>}
                    <span className="spotify-play-overlay">▶</span>
                  </div>
                  <span className="spotify-card-index">{String(index + 1).padStart(2, "0")} / PLAYLIST</span>
                  <strong>{playlist.name}</strong>
                  <span className="spotify-card-description">{playlist.description?.replace(/<[^>]*>/g, "") || "Spotify koleksiyonumdan bir liste."}</span>
                  <span className="spotify-card-meta">{playlist.track_count} TRACKS <i /> {playlist.public ? "PUBLIC" : "PRIVATE"}</span>
                </button>
              ))}
            </div>
            {visiblePlaylists.length === 0 && <p className="spotify-empty">Aramana uygun playlist bulunamadı.</p>}
          </section>

          {selected && (
            <section className="spotify-track-panel">
              <div className="spotify-section-head">
                <div><span className="spotify-eyebrow">NOW EXPLORING</span><h2>{selected.name}<span>.</span></h2></div>
                <button className="spotify-close" onClick={() => setSelected(null)}>Kapat ×</button>
              </div>
              {tracksLoading ? <p className="spotify-state"><span className="spotify-spinner" /> Parçalar yükleniyor...</p> : (
                <div className="spotify-track-list">
                  {tracks.map((track, index) => (
                    <a href={track.url} target="_blank" rel="noreferrer" className="spotify-track-row" key={track.id + "-" + index}>
                      <span className="spotify-track-number">{String(index + 1).padStart(2, "0")}</span>
                      {track.image ? <Image src={track.image} alt="" width={46} height={46} unoptimized /> : <span className="spotify-track-placeholder">♫</span>}
                      <span className="spotify-track-title"><strong>{track.name}{track.explicit && <i>E</i>}</strong><small>{track.artists} · {track.album}</small></span>
                      <span className="spotify-track-duration">{formatDuration(track.duration_ms)}</span>
                      <span className="spotify-track-arrow">↗</span>
                    </a>
                  ))}
                  {!tracks.length && <p className="spotify-empty">Bu playlist için gösterilebilir parça bulunamadı.</p>}
                </div>
              )}
            </section>
          )}
        </>
      )}

      <footer className="footer-v3 spotify-footer">
        <Link href="/" className="footer-logo-v3">SELIM<span>.</span></Link>
        <span>© 2026 ALL RIGHTS RESERVED</span>
        <a href="https://open.spotify.com" target="_blank" rel="noreferrer">POWERED BY SPOTIFY ↗</a>
      </footer>
    </main>
  );
}
