import { Artist } from '@/store/slices/userSlice';
import { jmdDiscoverArtists } from '@/utils/jamendo';

const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
let cachedArtists: Artist[] | null = null;
let cachedAt: number | null = null;

export async function getServerSideProps(): Promise<{ artists: Artist[] }> {
  const now = Date.now();
  if (cachedArtists && cachedAt && now - cachedAt < CACHE_TTL_MS) {
    return { artists: cachedArtists };
  }

  try {
    const artists = await jmdDiscoverArtists(undefined, 15);
    cachedArtists = artists;
    cachedAt = now;
    return { artists };
  } catch (error) {
    console.error('ARTISTS_SSR_ERROR', error);
    return { artists: cachedArtists ?? [] };
  }
}

