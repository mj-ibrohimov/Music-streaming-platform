'use client';

import { useEffect, useState } from 'react';
import { Playlist } from '@/store/slices/playlistSlice';
import SongCard from '@/components/SongCard';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import { usePlaylist } from '@/hooks/usePlaylist';
import { useAppDispatch } from '@/store/hooks';
import { setCurrentPlaylist } from '@/store/slices/playlistSlice';
import { Song } from '@/store/slices/musicPlayerSlice';

interface PlaylistDetailClientProps {
  playlist: Playlist | null;
}

export default function PlaylistDetailClient({ playlist }: PlaylistDetailClientProps) {
  const dispatch = useAppDispatch();
  const { playSong, setQueue } = useMusicPlayer();
  const { addSongToPlaylist, removeSongFromPlaylist } = usePlaylist();
  const [songs, setSongs] = useState<Song[]>(playlist?.songs ?? []);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Song[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  useEffect(() => {
    if (playlist) {
      dispatch(setCurrentPlaylist(playlist));
      setSongs(playlist.songs);
    }
  }, [dispatch, playlist]);

  if (!playlist) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Playlist not found</h1>
          <p className="text-gray-400">This playlist could not be loaded.</p>
        </div>
      </div>
    );
  }

  const handlePlaySong = (song: Song) => {
    setQueue(songs);
    playSong(song, songs);
  };

  const handleRemoveSong = (songId: string) => {
    removeSongFromPlaylist(playlist.id, songId);
    setSongs((prev) => prev.filter((s) => s.id !== songId));
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;

    try {
      setSearchLoading(true);
      setSearchError(null);
      const res = await fetch(`/api/jamendo/search?q=${encodeURIComponent(q)}&limit=12`);
      if (!res.ok) {
        throw new Error('Failed to search songs');
      }
      const data = await res.json();
      setSearchResults(data.tracks || []);
    } catch (err) {
      setSearchError(err instanceof Error ? err.message : 'Unknown error');
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleAddSong = (song: Song) => {
    addSongToPlaylist(playlist.id, song);
    setSongs((prev) => (prev.find((s) => s.id === song.id) ? prev : [...prev, song]));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8 mb-8 items-center md:items-start">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white flex-shrink-0">
          {playlist.name ? playlist.name.charAt(0).toUpperCase() : 'P'}
        </div>
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-bold mb-4 break-words">{playlist.name}</h1>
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

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">Add Music</h2>
        <form onSubmit={handleSearch} className="max-w-xl mb-4">
          <div className="flex items-center gap-3 bg-gray-800 rounded-full px-4 py-2 shadow-lg">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for songs to add"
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
          {searchError && <p className="mt-2 text-sm text-red-400">Error: {searchError}</p>}
        </form>

        {searchResults.length > 0 && (
          <div className="space-y-2">
            {searchResults.map((song) => (
              <div
                key={song.id}
                className="flex items-center justify-between gap-4 bg-gray-800 rounded-lg px-4 py-2"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium truncate">{song.title}</p>
                  <p className="text-sm text-gray-400 truncate">{song.artist}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleAddSong(song)}
                  className="px-3 py-1.5 rounded-full bg-primary-500 hover:bg-primary-600 text-xs font-medium transition-colors"
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">Songs</h2>
        <div className="space-y-2">
          {songs.map((song, index) => (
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


