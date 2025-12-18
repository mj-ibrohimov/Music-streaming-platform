'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setPlaylists } from '@/store/slices/playlistSlice';
import { addToHistory, followArtist, setLikedTracks } from '@/store/slices/userSlice';

const PLAYLISTS_KEY = 'musicstream_playlists';
const FOLLOWED_ARTISTS_KEY = 'musicstream_followed_artists';
const HISTORY_KEY = 'musicstream_recently_played';
const LIKED_TRACKS_KEY = 'musicstream_liked_tracks';

export default function LocalStorageSync() {
  const dispatch = useAppDispatch();
  const playlists = useAppSelector((state) => state.playlist.playlists);
  const followedArtists = useAppSelector((state) => state.user.followedArtists);
  const listeningHistory = useAppSelector((state) => state.user.listeningHistory);
  const likedTracks = useAppSelector((state) => state.user.likedTracks);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const storedPlaylists = window.localStorage.getItem(PLAYLISTS_KEY);
      const storedFollowed = window.localStorage.getItem(FOLLOWED_ARTISTS_KEY);
      const storedHistory = window.localStorage.getItem(HISTORY_KEY);
      const storedLiked = window.localStorage.getItem(LIKED_TRACKS_KEY);

      if (storedPlaylists) {
        const parsed = JSON.parse(storedPlaylists);
        if (Array.isArray(parsed)) {
          dispatch(setPlaylists(parsed));
        }
      }

      if (storedFollowed) {
        const parsed: string[] = JSON.parse(storedFollowed);
        parsed.forEach((id) => dispatch(followArtist(id)));
      }

      if (storedHistory) {
        const parsed: string[] = JSON.parse(storedHistory);
        parsed.forEach((id) => dispatch(addToHistory(id)));
      }

      if (storedLiked) {
        const parsed: string[] = JSON.parse(storedLiked);
        dispatch(setLikedTracks(parsed));
      }
    } catch {
      // ignore invalid storage
    }
  }, [dispatch]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(PLAYLISTS_KEY, JSON.stringify(playlists));
  }, [playlists]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(FOLLOWED_ARTISTS_KEY, JSON.stringify(followedArtists));
  }, [followedArtists]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(listeningHistory));
  }, [listeningHistory]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(LIKED_TRACKS_KEY, JSON.stringify(likedTracks));
  }, [likedTracks]);

  return null;
}


