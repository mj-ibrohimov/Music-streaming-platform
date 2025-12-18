import { Artist } from '@/store/slices/userSlice';
import { Song } from '@/store/slices/musicPlayerSlice';
import { jmdArtistById, jmdArtistFallbackTracks } from '@/utils/jamendo';

export async function getStaticProps(id: string): Promise<{ artist: Artist | null; songs: Song[] }> {
  try {
    const artist = await jmdArtistById(id);
    let songs: Song[] = [];

    if (artist) {
      // Always use keyword-based discovery so each artist gets a distinct
      // set of tracks, independent of Jamendo's artist catalog coverage.
      songs = await jmdArtistFallbackTracks(id, 10);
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
