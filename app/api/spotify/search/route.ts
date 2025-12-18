import { NextRequest, NextResponse } from 'next/server';
import { isSpotifyConfigured, searchTracks } from '@/utils/spotify';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = (searchParams.get('q') ?? '').trim();
    const limitParam = searchParams.get('limit');
    const limit = limitParam ? Number.parseInt(limitParam, 10) || 20 : 20;

    if (!query) {
      return NextResponse.json({ tracks: [] });
    }

    if (!isSpotifyConfigured()) {
      return NextResponse.json(
        { error: 'Spotify API is not configured on the server', tracks: [] },
        { status: 500 },
      );
    }

    const tracks = await searchTracks(query, limit);

    return NextResponse.json({ tracks });
  } catch {
    return NextResponse.json(
      { error: 'Failed to search Spotify tracks' },
      { status: 500 },
    );
  }
}

