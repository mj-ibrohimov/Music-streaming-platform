import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  addPlaylist,
  updatePlaylist,
  deletePlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist,
  setCurrentPlaylist,
} from '@/store/slices/playlistSlice';
import { Playlist } from '@/store/slices/playlistSlice';
import { Song } from '@/store/slices/musicPlayerSlice';

export const usePlaylist = () => {
  const dispatch = useAppDispatch();
  const playlists = useAppSelector((state) => state.playlist.playlists);
  const currentPlaylist = useAppSelector((state) => state.playlist.currentPlaylist);

  const createPlaylist = useCallback(async (name: string, description: string, isPublic: boolean) => {
    const newPlaylist: Playlist = {
      id: `playlist-${Date.now()}`,
      name,
      description,
      songs: [],
      imageUrl: '/default-playlist.jpg',
      createdAt: new Date().toISOString(),
      isPublic,
      userId: 'user-1',
    };
    
    dispatch(addPlaylist(newPlaylist));
    return newPlaylist;
  }, [dispatch]);

  const updatePlaylistData = useCallback((playlist: Playlist) => {
    dispatch(updatePlaylist(playlist));
  }, [dispatch]);

  const removePlaylist = useCallback((playlistId: string) => {
    dispatch(deletePlaylist(playlistId));
  }, [dispatch]);

  const addSong = useCallback((playlistId: string, song: Song) => {
    dispatch(addSongToPlaylist({ playlistId, song }));
  }, [dispatch]);

  const removeSong = useCallback((playlistId: string, songId: string) => {
    dispatch(removeSongFromPlaylist({ playlistId, songId }));
  }, [dispatch]);

  const selectPlaylist = useCallback((playlist: Playlist | null) => {
    dispatch(setCurrentPlaylist(playlist));
  }, [dispatch]);

  return {
    playlists,
    currentPlaylist,
    createPlaylist,
    updatePlaylist: updatePlaylistData,
    deletePlaylist: removePlaylist,
    addSongToPlaylist: addSong,
    removeSongFromPlaylist: removeSong,
    setCurrentPlaylist: selectPlaylist,
  };
};

