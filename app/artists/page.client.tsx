'use client';

import { Artist } from '@/store/slices/userSlice';
import ArtistCard from '@/components/ArtistCard';
import { useEffect, useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setArtists } from '@/store/slices/userSlice';

interface ArtistsClientProps {
  artists: Artist[];
}

export default function ArtistsClient({ artists }: ArtistsClientProps) {
  const dispatch = useAppDispatch();
  const followedArtistIds = useAppSelector((state) => state.user.followedArtists);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remoteArtists, setRemoteArtists] = useState<Artist[] | null>(null);

  useEffect(() => {
    dispatch(setArtists(artists));
  }, [dispatch, artists]);

  const visibleArtists = useMemo(() => {
    const base = remoteArtists ?? artists;
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return base;
    return base.filter((artist) => artist.name.toLowerCase().includes(trimmed));
  }, [artists, remoteArtists, query]);

  const { followed, others } = useMemo(() => {
    const followed: Artist[] = [];
    const others: Artist[] = [];
    const followedSet = new Set(followedArtistIds);
    visibleArtists.forEach((artist) => {
      if (followedSet.has(artist.id)) {
        followed.push(artist);
      } else {
        others.push(artist);
      }
    });
    return { followed, others };
  }, [visibleArtists, followedArtistIds]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setRemoteArtists(null);
      setError(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`/api/jamendo/artists?q=${encodeURIComponent(trimmed)}`);
      if (!res.ok) {
        throw new Error('Failed to search artists');
      }
      const data = await res.json();
      setRemoteArtists(data.artists || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      setRemoteArtists(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Artists</h1>

      <form onSubmit={handleSearch} className="max-w-xl mb-8">
        <div className="flex items-center gap-3 bg-gray-800 rounded-full px-4 py-2 shadow-lg">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for artists"
            className="flex-1 bg-transparent outline-none text-white placeholder:text-gray-500"
          />
          <button
            type="submit"
            className="px-4 py-1.5 rounded-full bg-primary-500 hover:bg-primary-600 text-sm font-medium transition-colors"
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
        {error && <p className="mt-2 text-sm text-red-400">Error: {error}</p>}
      </form>

      {followed.length > 0 && (
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Followed Artists</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {followed.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-bold mb-4">All Artists</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {others.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </section>
    </div>
  );
}




