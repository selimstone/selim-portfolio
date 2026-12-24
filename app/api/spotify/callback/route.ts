import { NextRequest, NextResponse } from "next/server";
import { saveSpotifySession, spotifyRedirectUri } from "@/app/lib/spotify";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const base = request.nextUrl.origin;
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const expectedState = request.cookies.get("spotify_oauth_state")?.value;
  const verifier = request.cookies.get("spotify_code_verifier")?.value;

  const clearOAuthCookies = (response: NextResponse) => {
    response.cookies.delete("spotify_oauth_state");
    response.cookies.delete("spotify_code_verifier");
    return response;
  };

  if (!code || !state || !expectedState || state !== expectedState || !verifier) {
    return clearOAuthCookies(NextResponse.redirect(new URL("/spotify?error=oauth", base)));
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  if (!clientId || !process.env.SPOTIFY_SESSION_SECRET) {
    return clearOAuthCookies(NextResponse.redirect(new URL("/spotify?error=setup", base)));
  }

  const tokenResponse = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      grant_type: "authorization_code",
      code,
      redirect_uri: spotifyRedirectUri(),
      code_verifier: verifier,
    }),
    cache: "no-store",
  });

  if (!tokenResponse.ok) {
    return clearOAuthCookies(NextResponse.redirect(new URL("/spotify?error=token", base)));
  }

  const token = await tokenResponse.json();
  await saveSpotifySession({
    access_token: token.access_token,
    refresh_token: token.refresh_token,
    expires_at: Date.now() + Number(token.expires_in ?? 3600) * 1000,
  });

  return clearOAuthCookies(NextResponse.redirect(new URL("/spotify?connected=1", base)));
}
