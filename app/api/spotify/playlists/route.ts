import { NextRequest, NextResponse } from 'next/server';

export async function GET(_request: NextRequest) {
  return NextResponse.json(
    { error: 'Use /api/spotify/playlists/[id] for playlist data or local playlists API' },
    { status: 400 },
  );
}




