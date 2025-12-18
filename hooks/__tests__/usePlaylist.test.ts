import { renderHook, act } from '@testing-library/react';
import { usePlaylist } from '../usePlaylist';
import { Provider } from 'react-redux';
import { store } from '@/store';
import { ReactNode } from 'react';

const wrapper = ({ children }: { children: ReactNode }) => (
  <Provider store={store}>{children}</Provider>
);

describe('usePlaylist', () => {
  it('creates a playlist', async () => {
    const { result } = renderHook(() => usePlaylist(), { wrapper });

    await act(async () => {
      const playlist = await result.current.createPlaylist(
        'Test Playlist',
        'Test Description',
        true
      );
      expect(playlist.name).toBe('Test Playlist');
      expect(playlist.description).toBe('Test Description');
      expect(playlist.isPublic).toBe(true);
    });
  });

  it('returns playlists from store', () => {
    const { result } = renderHook(() => usePlaylist(), { wrapper });
    expect(Array.isArray(result.current.playlists)).toBe(true);
  });
});




