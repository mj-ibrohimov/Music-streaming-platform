import { NextRequest, NextResponse } from 'next/server';

export async function GET(_request: NextRequest) {
  return NextResponse.json(
    { error: 'Use /api/spotify/search or /api/spotify/artists/[id] for artist data' },
    { status: 400 },
  );
}




