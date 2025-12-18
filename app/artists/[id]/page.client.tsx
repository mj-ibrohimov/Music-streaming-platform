'use client';

import Image from 'next/image';
import { Artist } from '@/store/slices/userSlice';
import { Song } from '@/store/slices/musicPlayerSlice';
import SongCard from '@/components/SongCard';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { followArtist, unfollowArtist } from '@/store/slices/userSlice';

interface ArtistDetailClientProps {
  artist: Artist | null;
  songs: Song[];
}

export default function ArtistDetailClient({ artist, songs }: ArtistDetailClientProps) {
  if (!artist) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Artist not found</h1>
          <p className="text-gray-400">This artist could not be loaded from Spotify.</p>
        </div>
      </div>
    );
  }

  const dispatch = useAppDispatch();
  const followedArtists = useAppSelector((state) => state.user.followedArtists);
  const isFollowing = followedArtists.includes(artist.id);
  const { playSong, setQueue } = useMusicPlayer();

  const handleFollow = () => {
    if (isFollowing) {
      dispatch(unfollowArtist(artist.id));
    } else {
      dispatch(followArtist(artist.id));
    }
  };

  const handlePlaySong = (song: Song) => {
    setQueue(songs);
    playSong(song, songs);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8 mb-8">
        <div className="relative w-full md:w-64 h-64 flex-shrink-0">
          <Image
            src={artist.imageUrl}
            alt={artist.name}
            fill
            className="rounded-full object-cover"
            sizes="256px"
          />
        </div>
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-4">{artist.name}</h1>
          <p className="text-gray-400 mb-4">{artist.bio}</p>
          <p className="text-sm text-gray-500 mb-6">
            {artist.followers.toLocaleString()} followers
          </p>
          <button
            onClick={handleFollow}
            className={`px-6 py-3 rounded-full font-medium transition-colors ${
              isFollowing
                ? 'bg-primary-500 hover:bg-primary-600'
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </button>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-bold mb-6">Popular Songs</h2>
        <div className="space-y-2">
          {songs.map((song) => (
            <SongCard key={song.id} song={song} onPlay={handlePlaySong} />
          ))}
        </div>
      </section>
    </div>
  );
}


