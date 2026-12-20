"use client";

import { useEffect, useState } from "react";

type Track = {
  isPlaying: boolean;
  title: string | null;
  artist: string | null;
};

export default function NowPlayingText() {
  const [track, setTrack] = useState<Track | null>(null);

  useEffect(() => {
    const fetchTrack = async () => {
      try {
        const response = await fetch(
          "https://spotify-now-playing-svg-phi.vercel.app/api?format=json",
          { cache: "no-store" }
        );

        if (!response.ok) throw new Error("Spotify API error");

        const data: Track = await response.json();
        setTrack(data);
      } catch {
        setTrack(null);
      }
    };

    fetchTrack();

    const interval = setInterval(fetchTrack, 30000);

    return () => clearInterval(interval);
  }, []);

  if (!track?.isPlaying || !track.title || !track.artist) {
    return (
      <div className="home-kicker-v4">
        <span className="home-kicker-line-v4" />
        <span>NOT PLAYING NOW</span>
      </div>
    );
  }

  return (
    <div className="spotify-now-playing-text">
      <span className="spotify-now-playing-dot" />
      <span>{track.artist}</span>
      <span>—</span>
      <span>{track.title}</span>
    </div>
  );
}