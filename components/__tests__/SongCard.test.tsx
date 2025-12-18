import { render, screen } from '@testing-library/react';
import SongCard from '../SongCard';
import { Song } from '@/store/slices/musicPlayerSlice';
import { Provider } from 'react-redux';
import { store } from '@/store';

const mockSong: Song = {
  id: '1',
  title: 'Test Song',
  artist: 'Test Artist',
  artistId: 'artist-1',
  duration: 180,
  album: 'Test Album',
  imageUrl: 'https://via.placeholder.com/300',
  audioUrl: 'https://example.com/audio.mp3',
};

const renderWithProvider = (component: React.ReactElement) => {
  return render(<Provider store={store}>{component}</Provider>);
};

describe('SongCard', () => {
  it('renders song information', () => {
    renderWithProvider(<SongCard song={mockSong} />);
    expect(screen.getByText('Test Song')).toBeInTheDocument();
    expect(screen.getByText('Test Artist')).toBeInTheDocument();
    expect(screen.getByText('3:00')).toBeInTheDocument();
  });

  it('calls onPlay when clicked', () => {
    const onPlay = jest.fn();
    renderWithProvider(<SongCard song={mockSong} onPlay={onPlay} />);
    const card = screen.getByRole('article');
    card.click();
    expect(onPlay).toHaveBeenCalledWith(mockSong);
  });

  it('renders without onPlay prop', () => {
    renderWithProvider(<SongCard song={mockSong} />);
    expect(screen.getByText('Test Song')).toBeInTheDocument();
  });
});




