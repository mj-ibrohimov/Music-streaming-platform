import { render, screen } from '@testing-library/react';
import ArtistCard from '../ArtistCard';
import { Artist } from '@/store/slices/userSlice';
import { Provider } from 'react-redux';
import { store } from '@/store';

const mockArtist: Artist = {
  id: 'artist-1',
  name: 'Test Artist',
  imageUrl: 'https://via.placeholder.com/300',
  bio: 'Test Bio',
  followers: 1000000,
};

const renderWithProvider = (component: React.ReactElement) => {
  return render(<Provider store={store}>{component}</Provider>);
};

describe('ArtistCard', () => {
  it('renders artist information', () => {
    renderWithProvider(<ArtistCard artist={mockArtist} />);
    expect(screen.getByText('Test Artist')).toBeInTheDocument();
    expect(screen.getByText('1,000,000 followers')).toBeInTheDocument();
    expect(screen.getByText('Follow')).toBeInTheDocument();
  });

  it('renders correct link', () => {
    renderWithProvider(<ArtistCard artist={mockArtist} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/artists/artist-1');
  });

  it('toggles follow button', () => {
    renderWithProvider(<ArtistCard artist={mockArtist} />);
    const button = screen.getByRole('button', { name: /follow/i });
    expect(button).toBeInTheDocument();
    button.click();
    expect(screen.getByText('Following')).toBeInTheDocument();
  });
});




