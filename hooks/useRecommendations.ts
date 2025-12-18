import { useEffect, useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import { Song } from '@/store/slices/musicPlayerSlice';

export const useRecommendations = () => {
  const [recommendations, setRecommendations] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listeningHistory = useAppSelector((state) => state.user.listeningHistory);
  const followedArtists = useAppSelector((state) => state.user.followedArtists);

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

    fetchRecommendations();
  }, [listeningHistory, followedArtists]);

  return { recommendations, loading, error };
};




