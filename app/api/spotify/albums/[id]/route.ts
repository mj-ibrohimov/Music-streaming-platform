import { NextRequest, NextResponse } from 'next/server';
import { getAlbumById } from '@/utils/spotify';
import { mapSpotifyTrackToSong } from '@/utils/spotifyMapper';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const album = await getAlbumById(id);

    if (!album) {
      return NextResponse.json(
        { error: 'Album not found or Spotify not configured' },
        { status: 404 },
      );
    }

    const tracks = (album.tracks?.items ?? []).map((track: any) =>
      mapSpotifyTrackToSong({ ...track, album }),
    );

    return NextResponse.json({
      album: {
        id: album.id,
        name: album.name,
        imageUrl: album.images?.[0]?.url ?? '',
        artist: album.artists?.[0]?.name ?? '',
        artistId: album.artists?.[0]?.id ?? '',
        totalTracks: album.total_tracks ?? 0,
      },
      tracks: tracks.filter(Boolean),
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch album from Spotify' },
      { status: 500 },
    );
  }
}


