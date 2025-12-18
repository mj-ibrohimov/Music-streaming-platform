import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  setCurrentSong,
  setQueue,
  togglePlay,
  setPlaying,
  setCurrentTime,
  setVolume,
  nextSong,
  previousSong,
  toggleRepeat,
  toggleShuffle,
} from '@/store/slices/musicPlayerSlice';
import { addToHistory } from '@/store/slices/userSlice';
import { Song } from '@/store/slices/musicPlayerSlice';

export const useMusicPlayer = () => {
  const dispatch = useAppDispatch();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const {
    currentSong,
    isPlaying,
    currentTime,
    volume,
    queue,
    currentIndex,
    repeat,
    shuffle,
  } = useAppSelector((state) => state.musicPlayer);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const lastSongIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!audioRef.current || !currentSong) return;

    const isNewSong = lastSongIdRef.current !== currentSong.id;

    if (isPlaying) {
      if (isNewSong) {
        audioRef.current.currentTime = 0;
      }
      audioRef.current.play().catch(() => {
        dispatch(setPlaying(false));
      });
    } else {
      audioRef.current.pause();
    }

    lastSongIdRef.current = currentSong.id;
  }, [isPlaying, currentSong, dispatch]);

  useEffect(() => {
    if (currentSong) {
      dispatch(addToHistory(currentSong.id));
    }
  }, [currentSong, dispatch]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      dispatch(setCurrentTime(audioRef.current.currentTime));
    }
  };

  const handleEnded = () => {
    if (repeat === 'one') {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    } else if (repeat === 'all' || currentIndex < queue.length - 1) {
      dispatch(nextSong());
    } else {
      dispatch(setPlaying(false));
    }
  };

  const playSong = (song: Song, songQueue?: Song[]) => {
    if (songQueue) {
      dispatch(setQueue(songQueue));
    }
    dispatch(setCurrentSong(song));
    dispatch(setPlaying(true));
  };

  const handleNext = () => {
    dispatch(nextSong());
  };

  const handlePrevious = () => {
    dispatch(previousSong());
  };

  const handleSeek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      dispatch(setCurrentTime(time));
    }
  };

  const handleVolumeChange = (newVolume: number) => {
    dispatch(setVolume(newVolume));
  };

  const setQueueHandler = (songQueue: Song[]) => {
    dispatch(setQueue(songQueue));
  };

  return {
    audioRef,
    currentSong,
    isPlaying,
    currentTime,
    volume,
    queue,
    repeat,
    shuffle,
    playSong,
    setQueue: setQueueHandler,
    togglePlay: () => dispatch(togglePlay()),
    handleNext,
    handlePrevious,
    handleSeek,
    handleTimeUpdate,
    handleEnded,
    handleVolumeChange,
    toggleRepeat: () => dispatch(toggleRepeat()),
    toggleShuffle: () => dispatch(toggleShuffle()),
  };
};

