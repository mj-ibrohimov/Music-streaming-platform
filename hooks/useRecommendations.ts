import { useEffect, useRef, useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import { Song } from '@/store/slices/musicPlayerSlice';

export const useRecommendations = () => {
  const [recommendations, setRecommendations] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const listeningHistory = useAppSelector((state) => state.user.listeningHistory);
  const followedArtists = useAppSelector((state) => state.user.followedArtists);
  const allSongs = useAppSelector((state) => {
    const songs: Song[] = [];
    state.playlist.playlists.forEach(playlist => {
      playlist.songs.forEach(song => {
        if (!songs.find(s => s.id === song.id)) {
          songs.push(song);
        }
      });
    });
    return songs;
  });

  // Track when recommendations were last refreshed to avoid refetching too often
  const lastFetchedRef = useRef<number | null>(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch('/api/recommendations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            history: listeningHistory,
            followedArtists,
            allSongs: allSongs.map(s => s.id),
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to fetch recommendations');
        }

        const data = await response.json();
        setRecommendations(data.recommendations || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        setRecommendations([]);
      } finally {
        setLoading(false);
      }
    };

    const now = Date.now();
    const shouldFetch =
      (listeningHistory.length > 0 || followedArtists.length > 0) &&
      (!lastFetchedRef.current || now - lastFetchedRef.current > 60 * 60 * 1000); // 1 hour

    if (shouldFetch) {
      lastFetchedRef.current = now;
      fetchRecommendations();
    }
  }, [listeningHistory, followedArtists, allSongs]);

  return { recommendations, loading, error };
};




