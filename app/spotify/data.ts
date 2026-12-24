export type SpotifyCollectionItem = {
  id: string;
  url: string;
  embedUrl: string;
  title?: string;
};

const playlistIds = [
  "2PVuBOyjtyKVOTj52HWL5J",
  "34BghfJCq2EQwGZSO0magN",
  "37i9dQZF1DZ06evO2BNFV6",
  "76lL9ToyC1NhJM7RJs7kkx",
  "2wyBM8cmtYJoZSyseBBMMt",
  "3siWHqfywOMTwI7tjOcFiu",
  "1jB0i8HBSNtRhUfhuvEPnQ",
  "3MjIZKE6laKr37NGw3AfSY",
  "488KbbD1DGZINI1KadMyie",
];

export const spotifyProfile = {
  displayName: "Selim Aktaş",
  username: "tfzyt6wcjdhl8dgt8w5lpmywo",
  url: "https://open.spotify.com/user/tfzyt6wcjdhl8dgt8w5lpmywo",
};

export const spotifyPlaylists: SpotifyCollectionItem[] = playlistIds.map((id) => ({
  id,
  url: id === "488KbbD1DGZINI1KadMyie"
    ? `https://open.spotify.com/playlist/${id}?pt=c2b87ac9799d02b45c6cfcc3afe9e211`
    : `https://open.spotify.com/playlist/${id}`,
  embedUrl: id === "488KbbD1DGZINI1KadMyie"
    ? `https://open.spotify.com/embed/playlist/${id}?pt=c2b87ac9799d02b45c6cfcc3afe9e211&utm_source=generator&theme=0`
    : `https://open.spotify.com/embed/playlist/${id}?utm_source=generator&theme=0`,
}));

export const spotifyAlbum: SpotifyCollectionItem = {
  id: "1Sn7hRcw5SP5osqfoGtEZC",
  title: "Trapanasyon — Ceg",
  url: "https://open.spotify.com/album/1Sn7hRcw5SP5osqfoGtEZC",
  embedUrl: "https://open.spotify.com/embed/album/1Sn7hRcw5SP5osqfoGtEZC?utm_source=generator&theme=0",
};
