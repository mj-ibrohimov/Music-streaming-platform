import { NextRequest } from 'next/server';
import { GET, POST } from '../playlists/route';

describe('/api/playlists', () => {
  it('GET returns playlists array', async () => {
    const req = new NextRequest('http://localhost/api/playlists');
    const res = await GET(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(Array.isArray(data.playlists)).toBe(true);
  });

  it('POST validates playlist name', async () => {
    const badReq = new NextRequest('http://localhost/api/playlists', {
      method: 'POST',
      body: JSON.stringify({ description: 'no name' }),
    });
    const badRes = await POST(badReq);
    expect(badRes.status).toBe(400);

    const goodReq = new NextRequest('http://localhost/api/playlists', {
      method: 'POST',
      body: JSON.stringify({ name: 'My Playlist', description: 'Test', isPublic: true }),
    });
    const goodRes = await POST(goodReq);
    const data = await goodRes.json();

    expect(goodRes.status).toBe(201);
    expect(data.playlist.name).toBe('My Playlist');
  });
});


