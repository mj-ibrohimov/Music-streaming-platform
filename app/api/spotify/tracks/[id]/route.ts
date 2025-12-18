import { NextRequest, NextResponse } from 'next/server';
import { getTrackById } from '@/utils/spotify';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const track = await getTrackById(id);

    if (!track) {
      return NextResponse.json(
        { error: 'Track not found or Spotify not configured' },
        { status: 404 },
      );
    }

    return NextResponse.json({ track });
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch track from Spotify' },
      { status: 500 },
    );
  }
}


