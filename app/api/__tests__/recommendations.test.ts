import { POST } from '../recommendations/route';
import { NextRequest } from 'next/server';

describe('POST /api/recommendations', () => {
  it('returns recommendations based on followed artists', async () => {
    const request = new NextRequest('http://localhost/api/recommendations', {
      method: 'POST',
      body: JSON.stringify({
        history: [],
        followedArtists: ['artist-1'],
        allSongs: ['1', '2', '3'],
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.recommendations).toBeDefined();
    expect(Array.isArray(data.recommendations)).toBe(true);
  });

  it('returns recommendations based on listening history', async () => {
    const request = new NextRequest('http://localhost/api/recommendations', {
      method: 'POST',
      body: JSON.stringify({
        history: ['1'],
        followedArtists: [],
        allSongs: ['1', '2', '3'],
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.recommendations).toBeDefined();
  });

  it('handles errors gracefully', async () => {
    const request = new NextRequest('http://localhost/api/recommendations', {
      method: 'POST',
      body: 'invalid json',
    });

    const response = await POST(request);
    expect(response.status).toBe(500);
  });
});




