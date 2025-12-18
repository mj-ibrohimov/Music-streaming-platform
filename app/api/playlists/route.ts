import { NextRequest, NextResponse } from 'next/server';
import { Playlist } from '@/store/slices/playlistSlice';

export async function GET(request: NextRequest) {
  try {
    const playlists: Playlist[] = [];
    return NextResponse.json({ playlists });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch playlists' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, isPublic } = body;

    if (!name) {
      return NextResponse.json(
        { error: 'Playlist name is required' },
        { status: 400 }
      );
    }

    const newPlaylist: Playlist = {
      id: `playlist-${Date.now()}`,
      name,
      description: description || '',
      songs: [],
      imageUrl: '/default-playlist.jpg',
      createdAt: new Date().toISOString(),
      isPublic: isPublic ?? true,
      userId: 'user-1',
    };

    return NextResponse.json({ playlist: newPlaylist }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create playlist' },
      { status: 500 }
    );
  }
}




