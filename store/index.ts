import { configureStore } from '@reduxjs/toolkit';
import musicPlayerReducer from './slices/musicPlayerSlice';
import playlistReducer from './slices/playlistSlice';
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    musicPlayer: musicPlayerReducer,
    playlist: playlistReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;




