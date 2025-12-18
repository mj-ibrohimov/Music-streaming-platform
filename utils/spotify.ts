import { Song } from '@/store/slices/musicPlayerSlice';
import { Artist } from '@/store/slices/userSlice';
import { Playlist } from '@/store/slices/playlistSlice';
import { mapSpotifyArtistToArtist, mapSpotifyTrackToSong } from './spotifyMapper';

const SPOTIFY_API_BASE = 'https://api.spotify.com/v1';
const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';

let cachedAccessToken: string | null = null;
let tokenExpiresAt = 0;

function spotifyEnvAvailable() {
  return !!process.env.SPOTIFY_CLIENT_ID && !!process.env.SPOTIFY_CLIENT_SECRET;
}

async function getAccessToken(): Promise<string> {
  if (!spotifyEnvAvailable()) {
    throw new Error('Spotify credentials are not configured');
  }

  if (cachedAccessToken && Date.now() < tokenExpiresAt - 60_000) {
    return cachedAccessToken;
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID as string;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET as string;

  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const res = await fetch(SPOTIFY_TOKEN_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${credentials}`,
    },
    body: 'grant_type=client_credentials',
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch Spotify token: ${res.status}`);
  }

  const data = (await res.json()) as { access_token: string; expires_in: number };
  cachedAccessToken = data.access_token;
  tokenExpiresAt = Date.now() + (data.expires_in ?? 3600) * 1000;

  return cachedAccessToken;
}

async function spotifyGet(path: string, params?: Record<string, string | number | undefined>) {
  const token = await getAccessToken();
  const url = new URL(`${SPOTIFY_API_BASE}${path}`);

  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.set(key, String(value));
    }
  });

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Spotify request failed: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function searchTracks(query: string, limit = 20): Promise<Song[]> {
  const trimmed = query.trim();
  if (!trimmed || !spotifyEnvAvailable()) return [];

  // Ask Spotify for more items than we ultimately need, because many tracks
  // have `preview_url = null` and are filtered out by `mapSpotifyTrackToSong`.
  const spotifyLimit = Math.min(limit * 3, 50);

  const data = await spotifyGet('/search', {
    q: trimmed,
    type: 'track',
    limit: spotifyLimit,
  });

  const tracks = (data.tracks?.items ?? []) as any[];
  const songs = tracks
    .map((track) => mapSpotifyTrackToSong(track))
    .filter((t): t is Song => !!t);
  return songs.slice(0, limit);
}

export async function getTopTracks(limit = 20): Promise<Song[]> {
  if (!spotifyEnvAvailable()) return [];

  // Use a very broad query to get a varied selection of tracks with previews.
  return searchTracks('year:2020-2024', limit);
}

export async function getPopularTracks(limit = 20): Promise<Song[]> {
  if (!spotifyEnvAvailable()) return [];

  // Broad pop-focused query; only tracks with preview_url survive mapping.
  return searchTracks('genre:pop', limit);
}

export async function getTrackById(id: string): Promise<Song | null> {
  if (!spotifyEnvAvailable()) return null;
  const data = await spotifyGet(`/tracks/${id}`, { market: 'US' });
  return mapSpotifyTrackToSong(data);
}

export async function getArtistById(id: string): Promise<Artist | null> {
  if (!spotifyEnvAvailable()) return null;
  const data = await spotifyGet(`/artists/${id}`);
  return mapSpotifyArtistToArtist(data);
}

export async function getArtistsByIds(ids: string[]): Promise<Artist[]> {
  if (!spotifyEnvAvailable() || ids.length === 0) return [];
  const uniqueIds = Array.from(new Set(ids)).slice(0, 50);
  const data = await spotifyGet('/artists', { ids: uniqueIds.join(',') });
  const artists = (data.artists ?? []) as any[];
  return artists.map((a) => mapSpotifyArtistToArtist(a));
}

export async function getArtistTopTracks(
  id: string,
  limit = 10,
  market = 'US',
): Promise<Song[]> {
  if (!spotifyEnvAvailable()) return [];
  const data = await spotifyGet(`/artists/${id}/top-tracks`, { market });
  const tracks = (data.tracks ?? []) as any[];
  const songs = tracks
    .map((track) => mapSpotifyTrackToSong(track))
    .filter((t): t is Song => !!t);
  return songs.slice(0, limit);
}

export async function getFeaturedArtists(limit = 12): Promise<Artist[]> {
  if (!spotifyEnvAvailable()) return [];

  const [top, popular] = await Promise.all([getTopTracks(50), getPopularTracks(50)]);
  const artistIds = Array.from(
    new Set(
      [...top, ...popular]
        .map((song) => song.artistId)
        .filter((id) => !!id),
    ),
  ).slice(0, limit);

  const artists = await getArtistsByIds(artistIds);
  return artists.slice(0, limit);
}

export async function getFeaturedPlaylists(limit = 6) {
  if (!spotifyEnvAvailable()) return [];

  const data = await spotifyGet('/browse/featured-playlists', {
    country: 'US',
    limit,
  });

  return (data.playlists?.items ?? []) as any[];
}

export async function getNewReleases(limit = 12) {
  if (!spotifyEnvAvailable()) return [];

  const data = await spotifyGet('/browse/new-releases', {
    country: 'US',
    limit,
  });

  return (data.albums?.items ?? []) as any[];
}

export async function getPlaylistWithTracks(id: string): Promise<Playlist | null> {
  if (!spotifyEnvAvailable()) return null;

  const data = await spotifyGet(`/playlists/${id}`, {
    market: 'US',
  });

  const items = (data.tracks?.items ?? []) as any[];
  const songs = items
    .map((item) => mapSpotifyTrackToSong(item.track))
    .filter((t): t is Song => !!t);

  const image =
    data.images?.[0]?.url ||
    data.images?.[1]?.url ||
    data.images?.[2]?.url ||
    'https://via.placeholder.com/300';

  return {
    id: data.id,
    name: data.name,
    description: data.description ?? '',
    songs,
    imageUrl: image,
    createdAt: items[0]?.added_at ?? new Date().toISOString(),
    isPublic: data.public ?? true,
    userId: data.owner?.id ?? 'spotify',
  };
}

export async function getAlbumById(id: string) {
  if (!spotifyEnvAvailable()) return null;

  const data = await spotifyGet(`/albums/${id}`, {
    market: 'US',
  });

  return data;
}

export async function getRecommendationsFromSeeds(
  seedTrackIds: string[],
  seedArtistIds: string[],
  limit = 20,
): Promise<Song[]> {
  if (!spotifyEnvAvailable()) return [];

  const params: Record<string, string | number> = {
    limit,
    market: 'US',
  };

  if (seedTrackIds.length > 0) {
    params.seed_tracks = seedTrackIds.slice(0, 5).join(',');
  }

  if (seedArtistIds.length > 0) {
    params.seed_artists = seedArtistIds.slice(0, 5).join(',');
  }

  if (!params.seed_tracks && !params.seed_artists) {
    return [];
  }

  const data = await spotifyGet('/recommendations', params);
  const tracks = (data.tracks ?? []) as any[];

  return tracks
    .map((track) => mapSpotifyTrackToSong(track))
    .filter((t): t is Song => !!t);
}

export function isSpotifyConfigured() {
  return spotifyEnvAvailable();
}


