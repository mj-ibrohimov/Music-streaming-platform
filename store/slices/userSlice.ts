import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  bio: string;
  followers: number;
}

export interface Concert {
  id: string;
  artistId: string;
  artistName: string;
  venue: string;
  city: string;
  date: string;
  imageUrl: string;
}

interface UserState {
  followedArtists: string[];
  artists: Artist[];
  concerts: Concert[];
  listeningHistory: string[];
  likedTracks: string[];
}

const initialState: UserState = {
  followedArtists: [],
  artists: [],
  concerts: [],
  listeningHistory: [],
  likedTracks: [],
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setArtists: (state, action: PayloadAction<Artist[]>) => {
      state.artists = action.payload;
    },
    followArtist: (state, action: PayloadAction<string>) => {
      if (!state.followedArtists.includes(action.payload)) {
        state.followedArtists.push(action.payload);
      }
    },
    unfollowArtist: (state, action: PayloadAction<string>) => {
      state.followedArtists = state.followedArtists.filter(id => id !== action.payload);
    },
    setConcerts: (state, action: PayloadAction<Concert[]>) => {
      state.concerts = action.payload;
    },
    addToHistory: (state, action: PayloadAction<string>) => {
      state.listeningHistory = [action.payload, ...state.listeningHistory.filter(id => id !== action.payload)].slice(0, 100);
    },
    setLikedTracks: (state, action: PayloadAction<string[]>) => {
      state.likedTracks = action.payload;
    },
    toggleLikedTrack: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.likedTracks.includes(id)) {
        state.likedTracks = state.likedTracks.filter(trackId => trackId !== id);
      } else {
        state.likedTracks.push(id);
      }
    },
  },
});

export const {
  setArtists,
  followArtist,
  unfollowArtist,
  setConcerts,
  addToHistory,
  setLikedTracks,
  toggleLikedTrack,
} = userSlice.actions;

export default userSlice.reducer;


