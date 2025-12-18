import { NextRequest, NextResponse } from 'next/server';

export async function GET(_request: NextRequest) {
  return NextResponse.json(
    { error: 'Use /api/spotify/search or /api/spotify/tracks/[id] for track data' },
    { status: 400 },
  );
}




