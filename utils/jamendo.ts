import { Song } from '@/store/slices/musicPlayerSlice';
import { Artist } from '@/store/slices/userSlice';

const JAMENDO_API_BASE = 'https://api.jamendo.com/v3.0';

// Fallback to the known client id provided in the environment setup if
// process.env is not correctly wired during development.
const JAMENDO_CLIENT_ID =
  process.env.JAMENDO_CLIENT_ID && process.env.JAMENDO_CLIENT_ID.trim().length > 0
    ? process.env.JAMENDO_CLIENT_ID.trim()
    : 'e474f1b0';

function jamendoEnvOk() {
  return !!JAMENDO_CLIENT_ID;
}

async function jamendoGet(
  path: string,
  params: Record<string, string | number | boolean | undefined> = {},
) {
  const url = new URL(`${JAMENDO_API_BASE}${path}`);
  url.searchParams.set('client_id', JAMENDO_CLIENT_ID);
  url.searchParams.set('format', 'json');

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value));
    }
  });

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Jamendo request failed: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  const results = (data as any).results;
  return Array.isArray(results) ? results : [];
}

function mapJamendoTrack(raw: any): Song | null {
  if (!raw || !raw.id || !raw.audio) return null;

  const image = raw.album_image || raw.image || '';
  return {
    id: String(raw.id),
    title: raw.name ?? '',
    artist: raw.artist_name ?? '',
    artistId: String(raw.artist_id ?? ''),
    duration: typeof raw.duration === 'number' ? raw.duration : 0,
    album: raw.album_name ?? '',
    imageUrl: image || 'https://via.placeholder.com/300',
    audioUrl: String(raw.audio),
  };
}

function mapJamendoArtist(raw: any): Artist {
  const image = raw.image || raw.image_original || '';
  return {
    id: String(raw.id),
    name: raw.name ?? '',
    imageUrl: image || 'https://via.placeholder.com/300',
    bio: raw.musicinfo?.description ?? 'Artist on Jamendo',
    // Jamendo exposes stats; use listeners count as a proxy for popularity
    followers: Number(raw.stats?.rate_listeners ?? 0),
  };
}

async function fetchTracksWithAudio(
  baseParams: Record<string, string | number | boolean>,
  limit: number,
): Promise<Song[]> {
  const pageSize = 50;
  let offset = 0;
  const collected: Song[] = [];

  while (collected.length < limit) {
    const batch = await jamendoGet('/tracks', {
      ...baseParams,
      limit: pageSize,
      offset,
      audioformat: 'mp32',
      include: 'musicinfo+stats',
    });

    if (!batch.length) break;

    for (const raw of batch) {
      const mapped = mapJamendoTrack(raw);
      if (mapped) {
        collected.push(mapped);
        if (collected.length >= limit) break;
      }
    }

    offset += pageSize;
  }

  return collected;
}

export async function jmdSearchTracks(query: string, limit = 20): Promise<Song[]> {
  const trimmed = query.trim();
  if (!trimmed || !jamendoEnvOk()) return [];

  return fetchTracksWithAudio(
    {
      search: trimmed,
      order: 'popularity_total',
    },
    limit,
  );
}

export async function jmdTopTracks(limit = 20): Promise<Song[]> {
  if (!jamendoEnvOk()) return [];
  return fetchTracksWithAudio({ order: 'popularity_total' }, limit);
}

export async function jmdPopularTracks(limit = 20): Promise<Song[]> {
  if (!jamendoEnvOk()) return [];
  return fetchTracksWithAudio({ order: 'popularity_week' }, limit);
}

export async function jmdFeaturedArtists(limit = 12): Promise<Artist[]> {
  if (!jamendoEnvOk()) return [];
  const results = await jamendoGet('/artists', {
    order: 'popularity_total',
    imagesize: 300,
    limit,
    include: 'musicinfo+stats',
  });
  return (results as any[]).map(mapJamendoArtist);
}

// Discover artists by searching tracks with common words; this helps when the
// Jamendo artists catalog is sparse. If a query is provided, only that word is
// used; otherwise a default list of discovery keywords is used.
export async function jmdDiscoverArtists(search?: string, limitPerQuery = 15): Promise<Artist[]> {
  if (!jamendoEnvOk()) return [];

  const keywords = search ? [search] : ['star', 'night', 'love', 'city', 'dream'];
  const seen = new Map<string, Artist>();

  for (const word of keywords) {
    const tracks = await jamendoGet('/tracks', {
      search: word,
      limit: limitPerQuery,
      include: 'musicinfo+stats',
      audioformat: 'mp32',
    });

    (tracks as any[]).forEach((raw) => {
      const id = String(raw.artist_id ?? '');
      const name = raw.artist_name ?? '';
      if (!id || !name || seen.has(id)) return;

      const image = raw.album_image || raw.image || '';
      const plays = Number(raw.stats?.listened_all ?? 0);

      const artist: Artist = {
        id,
        name,
        imageUrl: image || 'https://via.placeholder.com/300',
        bio: raw.musicinfo?.description ?? 'Artist on Jamendo',
        followers: plays,
      };

      seen.set(id, artist);
    });
  }

  return Array.from(seen.values());
}

export async function jmdArtistById(id: string): Promise<Artist | null> {
  if (!jamendoEnvOk()) return null;
  const results = await jamendoGet('/artists', { id, include: 'musicinfo+stats', imagesize: 300 });
  return results[0] ? mapJamendoArtist(results[0]) : null;
}

export async function jmdArtistTopTracks(id: string, limit = 10): Promise<Song[]> {
  if (!jamendoEnvOk()) return [];
  return fetchTracksWithAudio(
    {
      artist_id: id,
      order: 'popularity_total',
    },
    limit,
  );
}

const ARTIST_FALLBACK_KEYWORDS = [
  'star',
  'night',
  'love',
  'city',
  'dream',
  'sun',
  'moon',
  'sky',
  'heart',
  'road',
];

function hashStringToIndex(input: string | null | undefined, modulo: number): number {
  if (!modulo || modulo <= 0) return 0;
  const text = (input ?? '').toString();
  if (!text.length) return 0;

  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % modulo;
}

// Pick a deterministic keyword based on the artist id and fetch generic
// popular tracks for that word. This ensures each artist gets a different
// fallback set of songs instead of all sharing the same list.
export async function jmdArtistFallbackTracks(
  artistId: string | null | undefined,
  limit = 10,
): Promise<Song[]> {
  if (!jamendoEnvOk()) return [];
  const index = hashStringToIndex(artistId, ARTIST_FALLBACK_KEYWORDS.length);
  const keyword = ARTIST_FALLBACK_KEYWORDS[index];
  return fetchTracksWithAudio(
    {
      search: keyword,
      order: 'popularity_total',
    },
    limit,
  );
}

export async function jmdRecommendations(
  _seedTrackIds: string[],
  seedArtistIds: string[],
  limit = 20,
): Promise<Song[]> {
  if (!jamendoEnvOk()) return [];

  if (seedArtistIds.length) {
    return fetchTracksWithAudio(
      {
        artist_id: seedArtistIds.join('+'),
        order: 'popularity_week',
      },
      limit,
    );
  }

  return jmdPopularTracks(limit);
}

export function isJamendoConfigured() {
  return jamendoEnvOk();
}


