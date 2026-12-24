import "server-only";

import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "spotify_session";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

export type SpotifySession = {
  access_token: string;
  refresh_token: string;
  expires_at: number;
};

function secretKey() {
  const secret = process.env.SPOTIFY_SESSION_SECRET;
  if (!secret) throw new Error("SPOTIFY_SESSION_SECRET is not configured");
  return createHash("sha256").update(secret).digest();
}

function seal(value: SpotifySession) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", secretKey(), iv);
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(value), "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]).toString("base64url");
}

function unseal(value: string): SpotifySession | null {
  try {
    const payload = Buffer.from(value, "base64url");
    const iv = payload.subarray(0, 12);
    const tag = payload.subarray(12, 28);
    const encrypted = payload.subarray(28);
    const decipher = createDecipheriv("aes-256-gcm", secretKey(), iv);
    decipher.setAuthTag(tag);
    const raw = Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
    return JSON.parse(raw) as SpotifySession;
  } catch {
    return null;
  }
}

export async function saveSpotifySession(session: SpotifySession) {
  const jar = await cookies();
  jar.set(COOKIE_NAME, seal(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}

export async function clearSpotifySession() {
  const jar = await cookies();
  jar.delete(COOKIE_NAME);
}

export async function getSpotifySession(): Promise<SpotifySession | null> {
  const jar = await cookies();
  const value = jar.get(COOKIE_NAME)?.value;
  return value ? unseal(value) : null;
}

export async function getValidSpotifySession(): Promise<SpotifySession | null> {
  const session = await getSpotifySession();
  if (!session) return null;
  if (session.expires_at > Date.now() + 60_000) return session;

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  if (!clientId) throw new Error("SPOTIFY_CLIENT_ID is not configured");

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: session.refresh_token,
      client_id: clientId,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    await clearSpotifySession();
    return null;
  }

  const refreshed = await response.json();
  const nextSession: SpotifySession = {
    access_token: refreshed.access_token,
    refresh_token: refreshed.refresh_token ?? session.refresh_token,
    expires_at: Date.now() + Number(refreshed.expires_in ?? 3600) * 1000,
  };
  await saveSpotifySession(nextSession);
  return nextSession;
}

export async function spotifyFetch<T>(path: string, accessToken: string): Promise<T> {
  const response = await fetch("https://api.spotify.com/v1" + path, {
    headers: { Authorization: "Bearer " + accessToken },
    cache: "no-store",
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error("Spotify API " + response.status + ": " + detail.slice(0, 240));
  }
  return response.json() as Promise<T>;
}

export function spotifyRedirectUri() {
  return process.env.SPOTIFY_REDIRECT_URI ?? "https://selimstone.vercel.app/api/spotify/callback";
}

export function createCodeChallenge(verifier: string) {
  return createHash("sha256").update(verifier).digest("base64url");
}
