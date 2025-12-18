import { NextRequest, NextResponse } from 'next/server';
import { isSpotifyConfigured, searchTracks } from '@/utils/spotify';

export async function GET(_request: NextRequest) {
  const hasClientId = !!process.env.SPOTIFY_CLIENT_ID;
  const hasClientSecret = !!process.env.SPOTIFY_CLIENT_SECRET;

  try {
    let testResult: { sampleCount: number } | { error: string } = { sampleCount: 0 };

    if (isSpotifyConfigured()) {
      try {
        const tracks = await searchTracks('weeknd', 1);
        testResult = { sampleCount: tracks.length };
      } catch (err) {
        testResult = {
          error:
            err instanceof Error ? err.message : 'Unknown error while calling Spotify search',
        };
      }
    }

    return NextResponse.json({
      ok: true,
      spotifyConfigured: isSpotifyConfigured(),
      hasClientId,
      hasClientSecret,
      test: testResult,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        spotifyConfigured: isSpotifyConfigured(),
        hasClientId,
        hasClientSecret,
        test: { error: 'Unexpected failure in /api/spotify/test' },
      },
      { status: 500 },
    );
  }
}




