import { NextRequest, NextResponse } from 'next/server';
import { getTopTracks } from '@/utils/spotify';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limitParam = searchParams.get('limit');
    const limit = limitParam ? Number.parseInt(limitParam, 10) || 20 : 20;

    const tracks = await getTopTracks(limit);
    return NextResponse.json({ tracks });
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch top tracks from Spotify' },
      { status: 500 },
    );
  }
}




