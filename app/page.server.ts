import { Song } from '@/store/slices/musicPlayerSlice';
import { Artist } from '@/store/slices/userSlice';
import {
  jmdFeaturedArtists,
  jmdPopularTracks,
  jmdTopTracks,
  isJamendoConfigured,
} from '@/utils/jamendo';

interface HomeServerData {
  topTracks: Song[];
  popularTracks: Song[];
  featuredArtists: Artist[];
  jamendoReady: boolean;
}

export const revalidate = 3600;

export async function getServerSideProps(): Promise<HomeServerData> {
  const hasJamendoClient = isJamendoConfigured();

  if (!hasJamendoClient) {
    return {
      topTracks: [],
      popularTracks: [],
      featuredArtists: [],
      jamendoReady: false,
    };
  }

  try {
    const [topTracks, popularTracks, featuredArtists] = await Promise.all([
      jmdTopTracks(21),
      jmdPopularTracks(21),
      jmdFeaturedArtists(12),
    ]);

    return {
      topTracks,
      popularTracks,
      featuredArtists,
      jamendoReady: true,
    };
  } catch (error) {
    console.error('HOME_SSR_ERROR', error);
    return {
      topTracks: [] as Song[],
      popularTracks: [] as Song[],
      featuredArtists: [] as Artist[],
      jamendoReady: hasJamendoClient,
    };
  }
}

