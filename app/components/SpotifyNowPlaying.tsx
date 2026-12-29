"use client";

import { useEffect, useState } from "react";

type SpotifyPlayback = {
  isPlaying: boolean;
  title: string | null;
  artist: string | null;
};

const SPOTIFY_ENDPOINT =
  "https://spotify-now-playing-svg-phi.vercel.app/api?format=json";

export default function SpotifyNowPlaying() {
  const [playback, setPlayback] = useState<SpotifyPlayback | null>(null);

  useEffect(() => {
    let active = true;

    const refreshPlayback = async () => {
      try {
        const response = await fetch(SPOTIFY_ENDPOINT, { cache: "no-store" });

        if (!response.ok) {
          throw new Error("Spotify playback request failed");
        }

        const data = (await response.json()) as SpotifyPlayback;

        if (active) {
          setPlayback(data);
        }
      } catch {
        if (active) {
          setPlayback({ isPlaying: false, title: null, artist: null });
        }
      }
    };

    void refreshPlayback();
    const intervalId = window.setInterval(() => {
      void refreshPlayback();
    }, 30_000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  const isPlaying =
    Boolean(playback?.isPlaying) &&
    Boolean(playback?.title) &&
    Boolean(playback?.artist);

  const trackText = isPlaying
    ? `${playback?.artist} — ${playback?.title}`
    : "Not playing right now";

  return (
    <section
      className="home-spotify-support"
      aria-label="Spotify now playing and GitHub Sponsors"
    >
      <span className="home-spotify-label">SPOTIFY NOW PLAYING</span>

      <div className="home-spotify-row">
        <div className="spotify-now-playing-text" aria-live="polite">
          {isPlaying && <span className="spotify-now-playing-dot" />}
          <span className="home-spotify-track">{trackText}</span>
        </div>

        <a
          className="home-sponsor-link"
          href="https://github.com/sponsors/selimstone"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Support my open-source work on GitHub Sponsors"
        >
          SPONSOR <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
