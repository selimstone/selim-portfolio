import type { Metadata } from "next";
import SpotifyDashboard from "./SpotifyDashboard";

export const metadata: Metadata = {
  title: "Spotify",
  description: "Selim'in Spotify profili, playlist koleksiyonu ve müzik arşivi.",
};

export default function SpotifyPage() {
  return <SpotifyDashboard />;
}
