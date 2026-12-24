import Link from "next/link";
import SiteHeader from "../components/SiteHeader";

const spotifyProfile = {
  name: "selimstone",
  id: "selim1337",
  image:
    "https://i.scdn.co/image/ab67757000004cf8da01a49d5292050b3bee6f35",
};

const playlists = [
  {
    id: "76lL9ToyC1NhJM7RJs7kkx",
    title: "s",
    owner: "selimstone",
    tracks: 51,
    cover:
      "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da8474efefdcb354325425462fef",
    url: "https://open.spotify.com/playlist/76lL9ToyC1NhJM7RJs7kkx",
  },
  {
    id: "2wyBM8cmtYJoZSyseBBMMt",
    title: "Asfalt Rüzgarı",
    owner: "! Ahmet Aydın",
    tracks: 127,
    cover:
      "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da849be869175a2a51e5e1c307a4",
    url: "https://open.spotify.com/playlist/2wyBM8cmtYJoZSyseBBMMt",
  },
  {
    id: "3siWHqfywOMTwI7tjOcFiu",
    title: "Biraz sezen",
    owner: "Sude",
    tracks: 105,
    cover:
      "https://mosaic.scdn.co/300/ab67616d00001e020b425de4809bf4fc84cabf3aab67616d00001e021773d8c5158bab36592b24cbab67616d00001e0217afafa6b7cccfe930e2002dab67616d00001e02d88a971dc45348fe71861f7d",
    url: "https://open.spotify.com/playlist/3siWHqfywOMTwI7tjOcFiu",
  },
  {
    id: "34BghfJCq2EQwGZSO0magN",
    title: "kafamda çılgın sorular",
    owner: "selimstone",
    tracks: 72,
    cover:
      "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84e7b5cc5e082d7baa516ebbe4",
    url: "https://open.spotify.com/playlist/34BghfJCq2EQwGZSO0magN",
  },
  {
    id: "1jB0i8HBSNtRhUfhuvEPnQ",
    title: "Babamın gittiği gecede kaldım",
    owner: "Fazo",
    tracks: 101,
    cover:
      "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84386af6aabc5bec2a001e9d90",
    url: "https://open.spotify.com/playlist/1jB0i8HBSNtRhUfhuvEPnQ",
  },
  {
    id: "3MjIZKE6laKr37NGw3AfSY",
    title: "MINI TERORISTA",
    owner: "selimstone",
    tracks: 54,
    cover:
      "https://mosaic.scdn.co/300/ab67616d00001e023ae2b72dd639bbe51dcf63c8ab67616d00001e029f6aa763363d1d8205e5a148ab67616d00001e02b5bd0cd7d5f04fffe532edbdab67616d00001e02f2a746be40f916b7a7af5b78",
    url: "https://open.spotify.com/playlist/3MjIZKE6laKr37NGw3AfSY",
  },
  {
    id: "488KbbD1DGZINI1KadMyie",
    title: "I want you",
    owner: "selimstone",
    tracks: 32,
    cover: "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000d72c174ce4c98c6ad003291ec043",
    url: "https://open.spotify.com/playlist/488KbbD1DGZINI1KadMyie?si=d83381ac34254760&pt=c2b87ac9799d02b45c6cfcc3afe9e211",
  },
  {
    id: "2PVuBOyjtyKVOTj52HWL5J",
    title: "kalbimi ve ruhumu inciten her şeyi yok ettim",
    owner: "selimstone",
    tracks: 862,
    cover:
      "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da8402311f8a18ea9cc4ed4a9c9f",
    url: "https://open.spotify.com/playlist/2PVuBOyjtyKVOTj52HWL5J",
  },
];

export default function SpotifyDashboard() {
  return (
    <main className="projects-redesign spotify-minimal-page">
      <div className="background-grid" />
      <div className="background-glow" />

      <SiteHeader />

      <div className="spotify-minimal-shell">

        {/* ACCOUNT CONNECTION 
        <section className="spotify-account-card">
          <div>
          </div>

          <div className="spotify-account-main">
              <img
              className="spotify-account-avatar"
                src={spotifyProfile.image}
                alt="Selim Spotify profile"
              />
            <div className="spotify-account-details">
              <strong>{spotifyProfile.name}</strong>
              <span>Connected · {spotifyProfile.id}</span>
            </div>
          </div>
        </section>*/}

        {/* PLAYLISTS */}
        <section className="spotify-library-reference">
          <div className="spotify-library-reference-heading">
            <div>
              <span>YOUR LIBRARY</span>
              <h2>Playlists</h2>
            </div>

            <a
              href="/spotify"
              className="spotify-refresh-link"
              aria-label="Refresh playlists"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M20 7v5h-5M4 17v-5h5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M5.5 9a7 7 0 0 1 11.8-2L20 12M4 12l2.7 5a7 7 0 0 0 11.8-2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Refresh
            </a>
          </div>

          <div className="spotify-reference-playlist-grid">
            {playlists.map((playlist) => (
              <a
                key={playlist.id}
                href={playlist.url}
                target="_blank"
                rel="noreferrer"
                className="spotify-reference-playlist-card"
              >
                <div className="spotify-reference-cover">
                  {playlist.cover ? (
                    <img
                      src={playlist.cover}
                      alt={`${playlist.title} cover`}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="spotify-reference-cover-fallback" />
                  )}
                </div>

                <strong className="spotify-reference-playlist-title">
                  {playlist.title}
                </strong>

                <div className="spotify-reference-playlist-meta">
                  <span>{playlist.owner}</span>
                  <span>{playlist.tracks} tracks</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <footer className="footer-v3 spotify-minimal-footer">
          <Link href="/" className="footer-logo-v3">
            SELIM<span>.</span>
          </Link>

          <span>© 2026 ALL RIGHTS RESERVED</span>

        </footer>
      </div>
    </main>
  );
}