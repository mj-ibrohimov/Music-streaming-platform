import { NextRequest, NextResponse } from 'next/server';
import { jmdSearchTracks } from '@/utils/jamendo';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = (searchParams.get('q') ?? '').trim();
    const limitParam = searchParams.get('limit');
    const limit = limitParam ? Number.parseInt(limitParam, 10) || 20 : 20;

    if (!query) {
      return NextResponse.json({ tracks: [] });
    }

    const tracks = await jmdSearchTracks(query, limit);
    return NextResponse.json({ tracks });
  } catch (error) {
    console.error('JAMENDO_SEARCH_ERROR', error);
    return NextResponse.json(
      { error: 'Failed to search Jamendo tracks' },
      { status: 500 },
    );
  }
}


