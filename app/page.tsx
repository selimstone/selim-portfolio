
import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SpotifyNowPlaying from "./components/SpotifyNowPlaying";

export default function Home() {
  return (
    <main className="projects-redesign home-page-v4">
      <SiteHeader />

      <section className="home-hero-v4">
        <div className="home-main-v4">
<div className="home-kicker-v4">
            <span className="home-kicker-line-v4" />
            <span>PERSONAL PORTFOLIO</span>
          </div>

          <h1>
            Turning ideas
            <br />
            into <span>reality.</span>
          </h1>

          <div className="home-intro-bottom-v4">
            <p>
Ben Selim. Dijital deneyimler ve web uygulamaları geliştiriyor, yeni teknolojileri keşfediyor ve öğrendiklerimi işlevsel projelere dönüştürüyorum.
            </p>

          </div>

          <div className="home-spotify-support-v4">
            <iframe
              src="https://spotify-now-playing-svg-phi.vercel.app/api/live?style=luxury&theme=dark"
              title="Spotify Now Playing"
              loading="lazy"
            />
            <a
              href="https://github.com/sponsors/selimstone"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Support my open-source projects on GitHub Sponsors"
            >
              <span>SUPPORT OPEN SOURCE</span>
              <strong>Become a sponsor ↗</strong>
            </a>
          </div>
        </div>

        <aside className="home-side-v4">
          <div className="home-symbol-v4" aria-hidden="true">
            S<span>.</span>
          </div>

          <div className="home-side-info-v4">
            <div className="home-info-row-v4">
              <span className="home-info-label-v4">BASED IN</span>
              <span>Türkiye</span>
            </div>

            <div className="home-info-row-v4">
              <span className="home-info-label-v4">FOCUS</span>
              <span>Web Development · AI</span>
            </div>

            <div className="home-info-row-v4">
              <span className="home-info-label-v4">APPROACH</span>
              <span>Learn · Build · Improve</span>
            </div>
          </div>

          <SpotifyNowPlaying />
        </aside>
      </section>

      <footer className="footer-v3">
        <Link href="/" className="footer-logo-v3">
          SELIM<span>.</span>
        </Link>

        <span>© 2026 ALL RIGHTS RESERVED</span>

        <div>
          <a
            href="https://github.com/selimstone"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB
          </a>
        </div>
      </footer>
    </main>
  );
}
