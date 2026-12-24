"use client";

import Link from "next/link";
import SiteHeader from "../components/SiteHeader";

const playlists = [
  { name: "s", owner: "selimstone", tracks: 51, code: "S", tone: "silver" },
  { name: "Asfalt Rüzgarı", owner: "Ahmet Aydın", tracks: 127, code: "AR", tone: "amber" },
  { name: "Biraz sezen", owner: "Sude", tracks: 105, code: "BS", tone: "rose" },
  { name: "kafamda çılgın sorular", owner: "selimstone", tracks: 72, code: "KÇ", tone: "violet" },
  { name: "Babamın gittiği gecede kaldım", owner: "Fazo", tracks: 101, code: "BG", tone: "blue" },
  { name: "MINI TERORISTA", owner: "selimstone", tracks: 54, code: "MT", tone: "lime" },
  { name: "I want you", owner: "selimstone", tracks: 32, code: "IW", tone: "coral" },
  { name: "sel", owner: "selimstone", tracks: 27, code: "SL", tone: "mint" },
  {
    name: "kalbimi ve ruhumu inciten her şeyi yok ettim",
    owner: "selimstone",
    tracks: 862,
    code: "KR",
    tone: "night",
  },
];

const accountStats = [
  { label: "Followers", value: "07" },
  { label: "Your Playlists", value: "09" },
  { label: "Account Type", value: "Premium" },
];

export default function SpotifyPage() {
  return (
    <main className="portfolio projects-redesign spotify-page">
      <div className="background-grid" aria-hidden="true" />
      <div className="background-glow" aria-hidden="true" />

      <SiteHeader />

      <section className="spotify-hero">
        <div className="spotify-hero-copy">
          <span className="spotify-eyebrow">04 / PERSONAL COLLECTION</span>
          <h1>
            Soundtrack
            <br />
            of <span>my days.</span>
          </h1>
          <p>
            Dinlediğim müzikler, kendi listelerim ve Spotify kütüphanem.
            Dijital dünyamın biraz daha kişisel bir köşesi.
          </p>
          <a
            className="spotify-profile-link"
            href="https://open.spotify.com/user/selimstone"
            target="_blank"
            rel="noopener noreferrer"
          >
            OPEN SPOTIFY PROFILE <span aria-hidden="true">↗</span>
          </a>
        </div>

        <aside className="spotify-account-card" aria-label="Spotify account connection">
          <div className="spotify-account-top">
            <span>ACCOUNT CONNECTION</span>
            <span className="spotify-connected">
              <i /> CONNECTED
            </span>
          </div>

          <div className="spotify-avatar" aria-hidden="true">
            S<span>.</span>
          </div>

          <div className="spotify-account-identity">
            <span>SPOTIFY PROFILE</span>
            <strong>selimstone</strong>
            <small>@selimstone</small>
          </div>

          <div className="spotify-account-stats">
            {accountStats.map((stat) => (
              <div className="spotify-stat" key={stat.label}>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>

          <div className="spotify-account-bottom">
            <span>ACCOUNT STATUS</span>
            <strong><i /> Connected to Spotify</strong>
          </div>
        </aside>
      </section>

      <section className="spotify-library">
        <div className="spotify-section-heading">
          <div>
            <span className="spotify-eyebrow">01 — YOUR LIBRARY</span>
            <h2>Selected playlists<span>.</span></h2>
            <p>Dokuz liste. Farklı dönemler, ruh halleri ve hikâyeler.</p>
          </div>
          <span className="spotify-library-count">09 PLAYLISTS</span>
        </div>

        <div className="spotify-playlist-grid">
          {playlists.map((playlist, index) => (
            <article className="spotify-playlist-card" key={playlist.name}>
              <div className={`spotify-cover ${playlist.tone}`}>
                <span className="spotify-cover-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong>{playlist.code}</strong>
                <span className="spotify-cover-mark" aria-hidden="true">✳</span>
              </div>

              <div className="spotify-playlist-info">
                <div>
                  <h3>{playlist.name}</h3>
                  <p>{playlist.owner}</p>
                </div>
                <span className="spotify-track-count">
                  {playlist.tracks.toLocaleString("en-US")} tracks
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="spotify-note">
        <span className="spotify-note-mark" aria-hidden="true">♫</span>
        <div>
          <span className="spotify-eyebrow">A PERSONAL SPACE</span>
          <h2>Music is part of the process<span>.</span></h2>
          <p>
            Her liste, farklı bir ana ve zamana ait. Burası da o anların
            küçük bir arşivi.
          </p>
        </div>
        <a
          href="https://open.spotify.com/user/selimstone"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Spotify profile"
        >
          ↗
        </a>
      </section>

      <footer className="footer-v3 spotify-footer">
        <Link href="/" className="footer-logo-v3">
          SELIM<span>.</span>
        </Link>
        <div className="spotify-footer-credit">
          <strong>Spotify Profile Assistant · 2026</strong>
          <span>Independent project · Not affiliated with Spotify</span>
        </div>
        <a
          href="https://github.com/selimstone"
          target="_blank"
          rel="noopener noreferrer"
        >
          GITHUB ↗
        </a>
      </footer>

      <style jsx>{`
        .spotify-page {
          --spotify-accent: #a3e635;
        }

        .spotify-hero {
          width: min(1200px, 86%);
          margin: 0 auto;
          padding: 105px 0 100px;
          display: grid;
          grid-template-columns: minmax(0, 1.2fr) minmax(320px, 0.8fr);
          gap: clamp(50px, 8vw, 120px);
          align-items: center;
          animation: spotify-rise 0.8s ease both;
        }

        .spotify-eyebrow {
          color: var(--spotify-accent);
          font-size: 10px;
          font-weight: 650;
          letter-spacing: 2px;
        }

        .spotify-hero-copy h1 {
          margin: 27px 0 25px;
          color: var(--text-main);
          font-size: clamp(66px, 8.5vw, 112px);
          font-weight: 650;
          line-height: 0.94;
          letter-spacing: -7px;
        }

        .spotify-hero-copy h1 span,
        .spotify-section-heading h2 span,
        .spotify-note h2 span {
          color: var(--spotify-accent);
        }

        .spotify-hero-copy > p {
          max-width: 470px;
          margin: 0;
          color: var(--text-secondary);
          font-size: 14px;
          line-height: 1.95;
        }

        .spotify-profile-link {
          display: inline-flex;
          align-items: center;
          gap: 26px;
          margin-top: 35px;
          padding: 0 0 11px;
          border-bottom: 1px solid var(--border-color);
          color: var(--text-main);
          font-size: 10px;
          font-weight: 650;
          letter-spacing: 1.5px;
          text-decoration: none;
          transition: color 0.2s ease, border-color 0.2s ease;
        }

        .spotify-profile-link:hover {
          color: var(--spotify-accent);
          border-color: var(--spotify-accent);
        }

        .spotify-profile-link span {
          font-size: 16px;
        }

        .spotify-account-card {
          position: relative;
          padding: 25px;
          border: 1px solid var(--border-color);
          background: var(--card-background, var(--hover-bg));
          animation: spotify-rise 0.8s 0.12s ease both;
        }

        .spotify-account-top,
        .spotify-account-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          color: var(--text-muted);
          font-size: 9px;
          letter-spacing: 1.2px;
        }

        .spotify-connected {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: var(--spotify-accent);
          white-space: nowrap;
        }

        .spotify-connected i,
        .spotify-account-bottom strong i {
          width: 6px;
          height: 6px;
          display: inline-block;
          border-radius: 50%;
          background: var(--spotify-accent);
          box-shadow: 0 0 12px rgba(163, 230, 53, 0.45);
        }

        .spotify-avatar {
          width: 76px;
          height: 76px;
          margin: 36px 0 18px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(163, 230, 53, 0.45);
          background: linear-gradient(145deg, rgba(163, 230, 53, 0.18), rgba(163, 230, 53, 0.025));
          color: var(--text-main);
          font-size: 42px;
          font-weight: 750;
          letter-spacing: -5px;
        }

        .spotify-avatar span {
          color: var(--spotify-accent);
        }

        .spotify-account-identity {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .spotify-account-identity > span {
          color: var(--text-muted);
          font-size: 9px;
          letter-spacing: 1.5px;
        }

        .spotify-account-identity strong {
          color: var(--text-main);
          font-size: 25px;
          font-weight: 600;
          letter-spacing: -0.8px;
        }

        .spotify-account-identity small {
          color: var(--text-secondary);
          font-size: 12px;
        }

        .spotify-account-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          margin-top: 28px;
          padding: 20px 0;
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
        }

        .spotify-stat {
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .spotify-stat + .spotify-stat {
          padding-left: 13px;
          border-left: 1px solid var(--border-color);
        }

        .spotify-stat span {
          color: var(--text-muted);
          font-size: 9px;
        }

        .spotify-stat strong {
          overflow-wrap: anywhere;
          color: var(--text-main);
          font-size: clamp(14px, 1.7vw, 20px);
          font-weight: 650;
        }

        .spotify-account-bottom {
          padding-top: 19px;
        }

        .spotify-account-bottom strong {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--text-secondary);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0;
        }

        .spotify-library {
          width: min(1200px, 86%);
          margin: 0 auto;
          padding: 75px 0 115px;
          border-top: 1px solid var(--border-color);
        }

        .spotify-section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 25px;
          margin-bottom: 38px;
        }

        .spotify-section-heading h2 {
          margin: 14px 0 8px;
          color: var(--text-main);
          font-size: clamp(34px, 4.5vw, 52px);
          font-weight: 600;
          letter-spacing: -2.8px;
        }

        .spotify-section-heading p {
          margin: 0;
          color: var(--text-secondary);
          font-size: 12px;
          line-height: 1.8;
        }

        .spotify-library-count {
          padding-bottom: 5px;
          color: var(--text-muted);
          font-size: 9px;
          letter-spacing: 1.5px;
          white-space: nowrap;
        }

        .spotify-playlist-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 27px 22px;
        }

        .spotify-playlist-card {
          min-width: 0;
          padding: 13px;
          border: 1px solid var(--border-color);
          background: var(--card-background, var(--hover-bg));
          transition: transform 0.3s ease, border-color 0.3s ease, background 0.3s ease;
          animation: spotify-rise 0.65s ease both;
        }

        .spotify-playlist-card:hover {
          transform: translateY(-5px);
          border-color: rgba(163, 230, 53, 0.55);
          background: var(--hover-bg);
        }

        .spotify-cover {
          position: relative;
          aspect-ratio: 1.65 / 1;
          overflow: hidden;
          display: grid;
          place-items: center;
          background: #20252c;
        }

        .spotify-cover::before,
        .spotify-cover::after {
          content: "";
          position: absolute;
          width: 180px;
          height: 180px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 50%;
          transform: rotate(-25deg) scaleX(1.6);
        }

        .spotify-cover::after {
          width: 125px;
          height: 125px;
          transform: rotate(35deg) scaleX(1.5);
        }

        .spotify-cover > strong {
          position: relative;
          z-index: 1;
          color: rgba(255, 255, 255, 0.94);
          font-size: clamp(43px, 5vw, 65px);
          font-weight: 800;
          letter-spacing: -5px;
          text-shadow: 0 5px 25px rgba(0, 0, 0, 0.2);
        }

        .spotify-cover-index,
        .spotify-cover-mark {
          position: absolute;
          z-index: 2;
          color: rgba(255, 255, 255, 0.75);
          font-size: 9px;
          letter-spacing: 1.5px;
        }

        .spotify-cover-index {
          top: 13px;
          left: 14px;
        }

        .spotify-cover-mark {
          right: 14px;
          bottom: 10px;
          font-size: 19px;
        }

        .spotify-cover.silver { background: linear-gradient(135deg, #6c747a, #252c32); }
        .spotify-cover.amber { background: linear-gradient(135deg, #b77a3d, #34251e); }
        .spotify-cover.rose { background: linear-gradient(135deg, #b87986, #39242f); }
        .spotify-cover.violet { background: linear-gradient(135deg, #7665a6, #211e37); }
        .spotify-cover.blue { background: linear-gradient(135deg, #5c87a4, #1b2b3c); }
        .spotify-cover.lime { background: linear-gradient(135deg, #829d48, #26321d); }
        .spotify-cover.coral { background: linear-gradient(135deg, #c77b66, #472a2a); }
        .spotify-cover.mint { background: linear-gradient(135deg, #57958a, #1c3435); }
        .spotify-cover.night { background: linear-gradient(135deg, #55536e, #151722); }

        .spotify-playlist-info {
          min-height: 91px;
          padding: 16px 2px 3px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 12px;
        }

        .spotify-playlist-info h3 {
          margin: 0;
          overflow-wrap: anywhere;
          color: var(--text-main);
          font-size: 14px;
          font-weight: 600;
          line-height: 1.45;
        }

        .spotify-playlist-info p {
          margin: 5px 0 0;
          color: var(--text-muted);
          font-size: 11px;
        }

        .spotify-track-count {
          color: var(--text-secondary);
          font-size: 10px;
          letter-spacing: 0.3px;
        }

        .spotify-note {
          width: min(1200px, 86%);
          margin: 0 auto 100px;
          padding: 35px 38px;
          display: grid;
          grid-template-columns: 58px minmax(0, 1fr) auto;
          align-items: center;
          gap: 25px;
          border: 1px solid var(--border-color);
          background: var(--card-background, var(--hover-bg));
        }

        .spotify-note-mark {
          color: var(--spotify-accent);
          font-size: 48px;
          line-height: 1;
        }

        .spotify-note h2 {
          margin: 10px 0 7px;
          color: var(--text-main);
          font-size: clamp(22px, 3vw, 31px);
          font-weight: 550;
          letter-spacing: -1.4px;
        }

        .spotify-note p {
          margin: 0;
          color: var(--text-secondary);
          font-size: 12px;
          line-height: 1.8;
        }

        .spotify-note > a {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border: 1px solid var(--border-color);
          color: var(--text-main);
          text-decoration: none;
          transition: color 0.2s ease, border-color 0.2s ease;
        }

        .spotify-note > a:hover {
          color: var(--spotify-accent);
          border-color: var(--spotify-accent);
        }

        .spotify-footer {
          grid-template-columns: 1fr 2fr 1fr;
          align-items: center;
        }

        .spotify-footer-credit {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 7px;
          text-align: center;
        }

        .spotify-footer-credit strong {
          color: var(--text-main);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.3px;
        }

        .spotify-footer-credit span {
          color: var(--text-muted);
          font-size: 9px;
        }

        .spotify-footer > a:last-child {
          justify-self: end;
          color: var(--text-secondary);
          font-size: 9px;
          letter-spacing: 1.3px;
          text-decoration: none;
        }

        .spotify-footer > a:last-child:hover {
          color: var(--spotify-accent);
        }

        @keyframes spotify-rise {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 900px) {
          .spotify-hero {
            width: 88%;
            grid-template-columns: 1fr 0.9fr;
            gap: 35px;
            padding: 85px 0;
          }

          .spotify-hero-copy h1 {
            font-size: clamp(58px, 8vw, 78px);
            letter-spacing: -4px;
          }

          .spotify-account-card {
            padding: 20px;
          }

          .spotify-library,
          .spotify-note {
            width: 88%;
          }

          .spotify-playlist-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .spotify-hero {
            width: 86%;
            grid-template-columns: 1fr;
            gap: 48px;
            padding: 75px 0 70px;
          }

          .spotify-hero-copy h1 {
            font-size: clamp(57px, 14vw, 78px);
            letter-spacing: -4px;
          }

          .spotify-account-card {
            max-width: 480px;
          }

          .spotify-library {
            width: 86%;
            padding: 65px 0 80px;
          }

          .spotify-section-heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 13px;
          }

          .spotify-section-heading h2 {
            font-size: 35px;
            letter-spacing: -1.8px;
          }

          .spotify-playlist-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .spotify-playlist-card {
            display: grid;
            grid-template-columns: 112px minmax(0, 1fr);
            align-items: center;
            gap: 15px;
            padding: 10px;
          }

          .spotify-cover {
            aspect-ratio: 1;
          }

          .spotify-cover > strong {
            font-size: 39px;
          }

          .spotify-playlist-info {
            min-height: 100px;
            padding: 5px 0;
          }

          .spotify-playlist-info h3 {
            font-size: 13px;
          }

          .spotify-note {
            width: 86%;
            margin-bottom: 70px;
            padding: 25px;
            grid-template-columns: 35px minmax(0, 1fr);
            gap: 16px;
          }

          .spotify-note-mark {
            font-size: 34px;
          }

          .spotify-note h2 {
            font-size: 23px;
          }

          .spotify-note > a {
            grid-column: 2;
            justify-self: start;
          }

          .spotify-footer {
            grid-template-columns: 1fr 1fr;
          }

          .spotify-footer-credit {
            grid-column: 1 / -1;
            grid-row: 2;
            align-items: flex-start;
            text-align: left;
          }
        }

        @media (max-width: 380px) {
          .spotify-account-stats {
            grid-template-columns: 1fr 1fr 1fr;
          }

          .spotify-stat + .spotify-stat {
            padding-left: 8px;
          }

          .spotify-stat span {
            font-size: 8px;
          }

          .spotify-stat strong {
            font-size: 13px;
          }

          .spotify-playlist-card {
            grid-template-columns: 94px minmax(0, 1fr);
            gap: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .spotify-hero,
          .spotify-account-card,
          .spotify-playlist-card {
            animation: none;
          }

          .spotify-playlist-card,
          .spotify-profile-link,
          .spotify-note > a {
            transition: none;
          }
        }
      `}</style>
    </main>
  );
}
