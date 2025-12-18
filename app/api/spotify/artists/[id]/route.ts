import { NextRequest, NextResponse } from 'next/server';
import { getArtistById, getArtistTopTracks } from '@/utils/spotify';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;

    const [artist, topTracks] = await Promise.all([
      getArtistById(id),
      getArtistTopTracks(id, 10),
    ]);

    if (!artist) {
      return NextResponse.json(
        { error: 'Artist not found or Spotify not configured' },
        { status: 404 },
      );
    }

    return NextResponse.json({ artist, topTracks });
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch artist from Spotify' },
      { status: 500 },
    );
  }
}


