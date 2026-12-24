import { NextResponse } from "next/server";
import { clearSpotifySession } from "@/app/lib/spotify";

export async function POST(request: Request) {
  await clearSpotifySession();
  return NextResponse.redirect(new URL("/spotify?disconnected=1", request.url), { status: 303 });
}
