import { render, screen } from '@testing-library/react';
import PlaylistCard from '../PlaylistCard';
import { Playlist } from '@/store/slices/playlistSlice';

const mockPlaylist: Playlist = {
  id: 'playlist-1',
  name: 'Test Playlist',
  description: 'Test Description',
  songs: [],
  imageUrl: 'https://via.placeholder.com/300',
  createdAt: new Date().toISOString(),
  isPublic: true,
  userId: 'user-1',
};

describe('PlaylistCard', () => {
  it('renders playlist information', () => {
    render(<PlaylistCard playlist={mockPlaylist} />);
    expect(screen.getByText('Test Playlist')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    expect(screen.getByText('0 songs')).toBeInTheDocument();
  });

  it('renders correct link', () => {
    render(<PlaylistCard playlist={mockPlaylist} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/playlists/playlist-1');
  });
});




