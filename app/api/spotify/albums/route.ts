import { NextRequest, NextResponse } from 'next/server';

export async function GET(_request: NextRequest) {
  return NextResponse.json(
    { error: 'Use /api/spotify/albums/[id] for album data' },
    { status: 400 },
  );
}




