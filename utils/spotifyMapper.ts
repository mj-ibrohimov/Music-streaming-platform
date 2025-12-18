import { Song } from '@/store/slices/musicPlayerSlice';
import { Artist } from '@/store/slices/userSlice';

export function mapSpotifyTrackToSong(track: any): Song | null {
  if (!track || !track.id) return null;

  const previewUrl: string | null = track.preview_url ?? null;
  // Only keep tracks that have a real Spotify preview URL.
  // This matches Spotify's own behavior: many tracks simply don't expose a preview.
  if (!previewUrl) return null;

  const image =
    track.album?.images?.[0]?.url ||
    track.album?.images?.[1]?.url ||
    track.album?.images?.[2]?.url ||
    'https://via.placeholder.com/300';

  const primaryArtist = track.artists?.[0];

  return {
    id: track.id,
    title: track.name,
    artist: primaryArtist?.name ?? 'Unknown Artist',
    artistId: primaryArtist?.id ?? '',
    duration: typeof track.duration_ms === 'number' ? track.duration_ms / 1000 : 0,
    album: track.album?.name ?? '',
    imageUrl: image,
    audioUrl: previewUrl,
  };
}

export function mapSpotifyArtistToArtist(artist: any): Artist {
  const image =
    artist.images?.[0]?.url ||
    artist.images?.[1]?.url ||
    artist.images?.[2]?.url ||
    'https://via.placeholder.com/300';

  return {
    id: artist.id,
    name: artist.name,
    imageUrl: image,
    bio: artist.genres?.[0] ? artist.genres[0] : 'Artist',
    followers: artist.followers?.total ?? artist.popularity ?? 0,
  };
}


