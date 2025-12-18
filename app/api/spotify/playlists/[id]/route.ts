import { NextRequest, NextResponse } from 'next/server';
import { getPlaylistWithTracks } from '@/utils/spotify';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const playlist = await getPlaylistWithTracks(id);

    if (!playlist) {
      return NextResponse.json(
        { error: 'Playlist not found or Spotify not configured' },
        { status: 404 },
      );
    }

    return NextResponse.json({ playlist });
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch playlist from Spotify' },
      { status: 500 },
    );
  }
}


