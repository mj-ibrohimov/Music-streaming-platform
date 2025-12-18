import { NextRequest } from 'next/server';
import { GET } from '../jamendo/search/route';
import * as jamendo from '@/utils/jamendo';

jest.mock('@/utils/jamendo');

describe('GET /api/jamendo/search', () => {
  it('returns empty list when query is missing', async () => {
    const req = new NextRequest('http://localhost/api/jamendo/search');
    const res = await GET(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(Array.isArray(data.tracks)).toBe(true);
    expect(data.tracks.length).toBe(0);
  });

  it('returns tracks when query is provided', async () => {
    (jamendo.jmdSearchTracks as jest.Mock).mockResolvedValue([
      { id: '1', title: 'Song', artist: 'Artist', artistId: 'a1', duration: 120, album: '', imageUrl: '', audioUrl: 'url' },
    ]);

    const req = new NextRequest('http://localhost/api/jamendo/search?q=test&limit=5');
    const res = await GET(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(Array.isArray(data.tracks)).toBe(true);
    expect(data.tracks.length).toBe(1);
  });
});


