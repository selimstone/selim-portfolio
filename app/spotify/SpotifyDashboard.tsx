import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import { spotifyAlbum, spotifyPlaylists, spotifyProfile } from "./data";

export default function SpotifyDashboard() {
  return (
    <main className="projects-redesign spotify-page spotify-showcase">
      <div className="background-grid" />
      <div className="background-glow" />
      <SiteHeader />

      <section className="spotify-hero">
        <div className="spotify-overline"><span /> PERSONAL LISTENING SPACE</div>
        <div className="spotify-hero-row">
          <div>
            <p className="spotify-eyebrow">MUSIC / COLLECTION / DISCOVERY</p>
            <h1>My Spotify<span>.</span></h1>
            <p className="spotify-lead">
              Dinlediğim müzikler, seçtiğim listeler ve kişisel müzik arşivim.
            </p>
          </div>
          <div className="spotify-brand-mark" aria-hidden="true">◖))</div>
        </div>
      </section>

      <section className="spotify-profile-panel spotify-static-profile">
        <div className="spotify-profile-main">
          <div className="spotify-avatar spotify-avatar-fallback" aria-hidden="true">S</div>
          <div className="spotify-profile-copy">
            <span className="spotify-eyebrow">LISTENING PROFILE</span>
            <h2>{spotifyProfile.displayName}</h2>
            <a href={spotifyProfile.url} target="_blank" rel="noreferrer">
              Spotify profilini aç ↗
            </a>
          </div>
        </div>
        <div className="spotify-profile-stats">
          <div><strong>{String(spotifyPlaylists.length).padStart(2, "0")}</strong><span>PLAYLISTS</span></div>
          <div><strong>01</strong><span>FEATURED ALBUM</span></div>
        </div>
      </section>

      <section className="spotify-library spotify-embed-library">
        <div className="spotify-section-head">
          <div>
            <span className="spotify-eyebrow">A PERSONAL SELECTION</span>
            <h2>My playlists<span>.</span></h2>
          </div>
          <span className="spotify-result-count">{String(spotifyPlaylists.length).padStart(2, "0")} COLLECTIONS</span>
        </div>

        <div className="spotify-embed-grid">
          {spotifyPlaylists.map((playlist, index) => (
            <article className="spotify-embed-card" key={playlist.id}>
              <div className="spotify-embed-card-head">
                <span>{String(index + 1).padStart(2, "0")} / PLAYLIST</span>
                <a href={playlist.url} target="_blank" rel="noreferrer">SPOTIFY'DA AÇ ↗</a>
              </div>
              <iframe
                title={playlist.title ?? `Spotify playlist ${index + 1}`}
                src={playlist.embedUrl}
                width="100%"
                height="352"
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </article>
          ))}
        </div>
      </section>

      <section className="spotify-featured-album">
        <div className="spotify-featured-copy">
          <span className="spotify-eyebrow">FEATURED IN MY LIBRARY</span>
          <h2>One album<span>.</span></h2>
          <p>Arşivimden öne çıkardığım albüm.</p>
          <a href={spotifyAlbum.url} target="_blank" rel="noreferrer">ALBÜMÜ SPOTIFY'DA AÇ ↗</a>
        </div>
        <iframe
          title={spotifyAlbum.title}
          src={spotifyAlbum.embedUrl}
          width="100%"
          height="352"
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </section>

      <footer className="footer-v3 spotify-footer">
        <Link href="/" className="footer-logo-v3">SELIM<span>.</span></Link>
        <span>© 2026 ALL RIGHTS RESERVED</span>
        <a href="https://open.spotify.com/" target="_blank" rel="noreferrer">POWERED BY SPOTIFY ↗</a>
      </footer>
    </main>
  );
}
