import { render, screen } from '@testing-library/react';
import ConcertCard from '../ConcertCard';
import { Concert } from '@/store/slices/userSlice';

const mockConcert: Concert = {
  id: 'concert-1',
  artistId: 'artist-1',
  artistName: 'Test Artist',
  venue: 'Test Venue',
  city: 'Test City',
  date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  imageUrl: 'https://via.placeholder.com/300',
};

describe('ConcertCard', () => {
  it('renders concert information', () => {
    render(<ConcertCard concert={mockConcert} />);
    expect(screen.getByText('Test Artist')).toBeInTheDocument();
    expect(screen.getByText('Test Venue')).toBeInTheDocument();
    expect(screen.getByText('Test City')).toBeInTheDocument();
  });
});




