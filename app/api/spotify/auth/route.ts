import { createHash, randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { createCodeChallenge } from "@/app/lib/spotify";

export const runtime = "nodejs";

export async function GET() {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  if (!clientId || !process.env.SPOTIFY_SESSION_SECRET) {
    return NextResponse.redirect(new URL("/spotify?error=setup", "https://selimstone.vercel.app"));
  }

  const state = randomBytes(24).toString("hex");
  const verifier = randomBytes(48).toString("base64url");
  const challenge = createCodeChallenge(verifier);
  const params = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: process.env.SPOTIFY_REDIRECT_URI ?? "https://selimstone.vercel.app/api/spotify/callback",
    code_challenge_method: "S256",
    code_challenge: challenge,
    state,
    scope: "user-read-private playlist-read-private playlist-read-collaborative",
  });

  const response = NextResponse.redirect("https://accounts.spotify.com/authorize?" + params.toString());
  const secure = process.env.NODE_ENV === "production";
  response.cookies.set("spotify_oauth_state", state, {
    httpOnly: true, secure, sameSite: "lax", path: "/api/spotify/callback", maxAge: 600,
  });
  response.cookies.set("spotify_code_verifier", verifier, {
    httpOnly: true, secure, sameSite: "lax", path: "/api/spotify/callback", maxAge: 600,
  });
  return response;
}
