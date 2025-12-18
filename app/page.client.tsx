'use client';

import { Song } from '@/store/slices/musicPlayerSlice';
import { Artist } from '@/store/slices/userSlice';
import SongCard from '@/components/SongCard';
import ArtistCard from '@/components/ArtistCard';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import { useEffect, useState } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { setArtists } from '@/store/slices/userSlice';
import { useRecommendations } from '@/hooks/useRecommendations';

interface HomeClientProps {
  topTracks: Song[];
  popularTracks: Song[];
  featuredArtists: Artist[];
  jamendoReady: boolean;
}

export default function HomeClient({
  topTracks,
  popularTracks,
  featuredArtists,
  jamendoReady,
}: HomeClientProps) {
  const dispatch = useAppDispatch();
  const { playSong, setQueue } = useMusicPlayer();
  const { recommendations, loading: recLoading, error: recError } = useRecommendations();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Song[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  useEffect(() => {
    dispatch(setArtists(featuredArtists));
  }, [dispatch, featuredArtists]);

  const playFromList = (song: Song, list: Song[]) => {
    setQueue(list);
    playSong(song, list);
  };

  const handleSearch = async (event: React.FormEvent) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

      try {
      setSearchLoading(true);
      setSearchError(null);

        const response = await fetch(
          `/api/jamendo/search?q=${encodeURIComponent(query)}&limit=16`,
        );

      if (!response.ok) {
        throw new Error('Failed to search tracks');
      }

      const data = await response.json();
      setSearchResults(data.tracks || []);
    } catch (error) {
      setSearchError(error instanceof Error ? error.message : 'Unknown error');
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-8">Welcome to MusicStream</h1>
        <p className="text-gray-400 text-lg mb-4">
          Discover new music, create playlists, and follow your favorite artists.
        </p>
        {!jamendoReady && (
          <p className="text-sm text-yellow-400 mb-4">
            Jamendo API credentials are not configured on the server. Set JAMENDO_CLIENT_ID in your
            environment to load live music data.
          </p>
        )}
        <form onSubmit={handleSearch} className="max-w-2xl">
          <div className="flex items-center gap-3 bg-gray-800 rounded-full px-4 py-2 shadow-lg">
            <svg className="w-5 h-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M8.5 3a5.5 5.5 0 104.102 9.102l3.148 3.148a1 1 0 001.415-1.415l-3.148-3.148A5.5 5.5 0 008.5 3zm-3.5 5.5a3.5 3.5 0 116.999 0 3.5 3.5 0 01-7 0z"
                clipRule="evenodd"
              />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for songs, artists, or albums"
              className="flex-1 bg-transparent outline-none text-white placeholder:text-gray-500"
            />
            <button
              type="submit"
              className="px-4 py-1.5 rounded-full bg-primary-500 hover:bg-primary-600 text-sm font-medium transition-colors"
              disabled={searchLoading}
            >
              {searchLoading ? 'Searching...' : 'Search'}
            </button>
          </div>
          {searchError && (
            <p className="mt-2 text-sm text-red-400">Error: {searchError}</p>
          )}
        </form>
      </section>

      {searchResults.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Search Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {searchResults.map((song) => (
              <SongCard
                key={song.id}
                song={song}
                onPlay={(s) => playFromList(s, searchResults)}
              />
            ))}
          </div>
        </section>
      )}

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Top Tracks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topTracks.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              onPlay={(s) => playFromList(s, topTracks)}
            />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Popular Songs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularTracks.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              onPlay={(s) => playFromList(s, popularTracks)}
            />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Recommended For You</h2>
        {recLoading && (
          <p className="text-gray-400 mb-4">Loading personalized recommendations...</p>
        )}
        {recError && (
          <p className="text-red-400 mb-4">Error loading recommendations: {recError}</p>
        )}
        {!recLoading && !recError && recommendations.length === 0 && (
          <p className="text-gray-400">
            Start playing music and following artists to see personalized recommendations.
          </p>
        )}
        {!recLoading && recommendations.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map((song) => (
              <SongCard
                key={song.id}
                song={song}
                onPlay={(s) => playFromList(s, recommendations)}
              />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">Featured Artists</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredArtists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </section>
    </div>
  );
}


