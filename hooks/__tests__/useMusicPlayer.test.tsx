'use client';

import { renderHook, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { ReactNode } from 'react';
import { store } from '@/store';
import { useMusicPlayer } from '../useMusicPlayer';
import { Song } from '@/store/slices/musicPlayerSlice';

const wrapper = ({ children }: { children: ReactNode }) => (
  <Provider store={store}>{children}</Provider>
);

const mockSong: Song = {
  id: 'test-song',
  title: 'Test Song',
  artist: 'Test Artist',
  artistId: 'artist-1',
  duration: 180,
  album: 'Test Album',
  imageUrl: 'https://via.placeholder.com/300',
  audioUrl: 'https://example.com/audio.mp3',
};

describe('useMusicPlayer', () => {
  it('sets current song and starts playing', () => {
    const { result } = renderHook(() => useMusicPlayer(), { wrapper });

    act(() => {
      result.current.playSong(mockSong, [mockSong]);
    });

    expect(result.current.currentSong?.id).toBe(mockSong.id);
    expect(result.current.isPlaying).toBe(true);
  });

  it('toggles play / pause state', () => {
    const { result } = renderHook(() => useMusicPlayer(), { wrapper });

    act(() => {
      result.current.playSong(mockSong, [mockSong]);
    });
    expect(result.current.isPlaying).toBe(true);

    act(() => {
      result.current.togglePlay();
    });
    expect(result.current.isPlaying).toBe(false);
  });
});


