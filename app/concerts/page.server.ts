import { Concert } from '@/store/slices/userSlice';
import { jmdFeaturedArtists, isJamendoConfigured } from '@/utils/jamendo';

export async function getServerSideProps() {
  try {
    if (!isJamendoConfigured()) {
      return {
        concerts: [] as Concert[],
      };
    }

    const artists = await jmdFeaturedArtists(8);

    const venues = [
      'Madison Square Garden',
      'O2 Arena',
      'Staples Center',
      'Coachella Stage',
      'Wembley Stadium',
      'Red Rocks Amphitheatre',
    ];

    const cities = [
      'New York, NY',
      'London, UK',
      'Los Angeles, CA',
      'Indio, CA',
      'Denver, CO',
      'Chicago, IL',
    ];

    const baseDays = [30, 45, 60, 75, 90, 105];

    const concerts: Concert[] = artists.slice(0, 6).map((artist, index) => ({
      id: `concert-${artist.id}-${index}`,
      artistId: artist.id,
      artistName: artist.name,
      venue: venues[index % venues.length],
      city: cities[index % cities.length],
      date: new Date(
        Date.now() + baseDays[index % baseDays.length] * 24 * 60 * 60 * 1000,
      ).toISOString(),
      imageUrl: artist.imageUrl,
    }));

    return {
      concerts,
    };
  } catch (error) {
    console.error('CONCERTS_SSR_ERROR', error);
    return {
      concerts: [] as Concert[],
    };
  }
}


