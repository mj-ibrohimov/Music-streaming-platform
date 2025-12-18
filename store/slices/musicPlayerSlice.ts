import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Song {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  duration: number;
  album: string;
  imageUrl: string;
  audioUrl: string;
}

interface MusicPlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  volume: number;
  queue: Song[];
  currentIndex: number;
  repeat: 'none' | 'one' | 'all';
  shuffle: boolean;
}

const initialState: MusicPlayerState = {
  currentSong: null,
  isPlaying: false,
  currentTime: 0,
  volume: 1,
  queue: [],
  currentIndex: -1,
  repeat: 'none',
  shuffle: false,
};

const musicPlayerSlice = createSlice({
  name: 'musicPlayer',
  initialState,
  reducers: {
    setCurrentSong: (state, action: PayloadAction<Song>) => {
      state.currentSong = action.payload;
      state.currentIndex = state.queue.findIndex(song => song.id === action.payload.id);
    },
    setQueue: (state, action: PayloadAction<Song[]>) => {
      state.queue = action.payload;
    },
    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    setPlaying: (state, action: PayloadAction<boolean>) => {
      state.isPlaying = action.payload;
    },
    setCurrentTime: (state, action: PayloadAction<number>) => {
      state.currentTime = action.payload;
    },
    setVolume: (state, action: PayloadAction<number>) => {
      state.volume = action.payload;
    },
    nextSong: (state) => {
      if (state.queue.length === 0) return;
      if (state.shuffle) {
        state.currentIndex = Math.floor(Math.random() * state.queue.length);
      } else {
        state.currentIndex = (state.currentIndex + 1) % state.queue.length;
      }
      state.currentSong = state.queue[state.currentIndex];
    },
    previousSong: (state) => {
      if (state.queue.length === 0) return;
      if (state.shuffle) {
        state.currentIndex = Math.floor(Math.random() * state.queue.length);
      } else {
        state.currentIndex = state.currentIndex <= 0 ? state.queue.length - 1 : state.currentIndex - 1;
      }
      state.currentSong = state.queue[state.currentIndex];
    },
    toggleRepeat: (state) => {
      const modes: ('none' | 'one' | 'all')[] = ['none', 'all', 'one'];
      const currentIndex = modes.indexOf(state.repeat);
      state.repeat = modes[(currentIndex + 1) % modes.length];
    },
    toggleShuffle: (state) => {
      state.shuffle = !state.shuffle;
    },
  },
});

export const {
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
} = musicPlayerSlice.actions;

export default musicPlayerSlice.reducer;




