'use client';

import Image from 'next/image';
import { Playlist } from '@/store/slices/playlistSlice';
import SongCard from '@/components/SongCard';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import { usePlaylist } from '@/hooks/usePlaylist';
import { useEffect } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { setCurrentPlaylist } from '@/store/slices/playlistSlice';

interface PlaylistDetailClientProps {
  playlist: Playlist | null;
}

export default function PlaylistDetailClient({ playlist }: PlaylistDetailClientProps) {
  const dispatch = useAppDispatch();
  const { playSong, setQueue } = useMusicPlayer();
  const { removeSongFromPlaylist } = usePlaylist();

  useEffect(() => {
    if (playlist) {
      dispatch(setCurrentPlaylist(playlist));
    }
  }, [dispatch, playlist]);

  if (!playlist) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Playlist not found</h1>
          <p className="text-gray-400">This playlist could not be loaded from Spotify.</p>
        </div>
      </div>
    );
  }

  const handlePlaySong = (song: any) => {
    setQueue(playlist.songs);
    playSong(song, playlist.songs);
  };

  const handleRemoveSong = (songId: string) => {
    removeSongFromPlaylist(playlist.id, songId);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8 mb-8">
        <div className="relative w-full md:w-64 h-64 flex-shrink-0">
          <Image
            src={playlist.imageUrl}
            alt={playlist.name}
            fill
            className="rounded-lg object-cover"
            sizes="256px"
          />
        </div>
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-4">{playlist.name}</h1>
          <p className="text-gray-400 mb-4">{playlist.description}</p>
          <p className="text-sm text-gray-500">
            {playlist.songs.length} songs • {playlist.isPublic ? 'Public' : 'Private'}
          </p>
          <button
            onClick={() => playlist.songs.length > 0 && handlePlaySong(playlist.songs[0])}
            className="mt-6 px-6 py-3 bg-primary-500 hover:bg-primary-600 rounded-full font-medium transition-colors"
          >
            Play All
          </button>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-bold mb-6">Songs</h2>
        <div className="space-y-2">
          {playlist.songs.map((song, index) => (
            <div key={song.id} className="flex items-center gap-4">
              <span className="text-gray-500 w-8">{index + 1}</span>
              <div className="flex-1">
                <SongCard song={song} onPlay={handlePlaySong} />
              </div>
              <button
                onClick={() => handleRemoveSong(song.id)}
                className="p-2 text-gray-400 hover:text-white"
                aria-label="Remove song"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


