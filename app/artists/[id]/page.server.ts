import { Artist } from '@/store/slices/userSlice';
import { Song } from '@/store/slices/musicPlayerSlice';
import { jmdArtistById, jmdArtistTopTracks, jmdSearchTracks } from '@/utils/jamendo';

export async function getStaticProps(id: string): Promise<{ artist: Artist | null; songs: Song[] }> {
  try {
    const artist = await jmdArtistById(id);
    let songs: Song[] = [];

    if (artist) {
      // Try Jamendo artist-specific top tracks first.
      songs = await jmdArtistTopTracks(id, 10);

      // Fallback: search by artist name if no tracks with audio were found.
      if (songs.length === 0) {
        songs = await jmdSearchTracks(artist.name, 20);
      }
    }

    return {
      artist,
      songs,
    };
  } catch (error) {
    console.error('ARTIST_SSR_ERROR', error);
    return {
      artist: null,
      songs: [],
    };
  }
}
