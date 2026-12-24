import type { Metadata } from "next";
import SpotifyDashboard from "./SpotifyDashboard";

export const metadata: Metadata = {
  title: "Spotify | SELIM",
};

export default function SpotifyPage() {
  return <SpotifyDashboard />;
}