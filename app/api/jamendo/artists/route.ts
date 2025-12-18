import { NextRequest, NextResponse } from 'next/server';
import { jmdDiscoverArtists } from '@/utils/jamendo';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = (searchParams.get('q') ?? '').trim();

    const artists = await jmdDiscoverArtists(query || undefined);

    return NextResponse.json({ artists });
  } catch (error) {
    console.error('JAMENDO_ARTISTS_SEARCH_ERROR', error);
    return NextResponse.json(
      { error: 'Failed to search Jamendo artists' },
      { status: 500 },
    );
  }
}


