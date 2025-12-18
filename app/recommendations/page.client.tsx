'use client';

import { useRecommendations } from '@/hooks/useRecommendations';
import SongCard from '@/components/SongCard';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';

export default function RecommendationsClient() {
  const { recommendations, loading, error } = useRecommendations();
  const { playSong, setQueue } = useMusicPlayer();

  const handlePlaySong = (song: any) => {
    if (recommendations.length > 0) {
      setQueue(recommendations);
      playSong(song, recommendations);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Recommendations for You</h1>

      {loading && (
        <div className="text-center py-12">
          <p className="text-gray-400">Loading recommendations...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-900 bg-opacity-50 border border-red-700 rounded-lg p-4 mb-8">
          <p className="text-red-200">Error: {error}</p>
        </div>
      )}

      {!loading && !error && recommendations.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">
            Start listening to music or follow artists to get personalized recommendations.
          </p>
        </div>
      )}

      {!loading && recommendations.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendations.map((song) => (
            <SongCard key={song.id} song={song} onPlay={handlePlaySong} />
          ))}
        </div>
      )}
    </div>
  );
}


