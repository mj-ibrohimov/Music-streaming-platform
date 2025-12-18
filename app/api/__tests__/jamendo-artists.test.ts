import { NextRequest } from 'next/server';
import { GET } from '../jamendo/artists/route';
import * as jamendo from '@/utils/jamendo';

jest.mock('@/utils/jamendo');

describe('GET /api/jamendo/artists', () => {
  it('returns artists for a query', async () => {
    (jamendo.jmdDiscoverArtists as jest.Mock).mockResolvedValue([
      { id: 'a1', name: 'Artist', imageUrl: '', bio: '', followers: 10 },
    ]);

    const req = new NextRequest('http://localhost/api/jamendo/artists?q=test');
    const res = await GET(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(Array.isArray(data.artists)).toBe(true);
    expect(data.artists.length).toBe(1);
  });
});


