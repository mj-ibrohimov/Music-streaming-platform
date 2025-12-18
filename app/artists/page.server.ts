import { Artist } from '@/store/slices/userSlice';
import { jmdFeaturedArtists } from '@/utils/jamendo';

export async function getServerSideProps(): Promise<{ artists: Artist[] }> {
  try {
    const artists = await jmdFeaturedArtists(24);
    return { artists };
  } catch (error) {
    console.error('ARTISTS_SSR_ERROR', error);
    return { artists: [] };
  }
}

