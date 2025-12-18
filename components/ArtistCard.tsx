'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Artist } from '@/store/slices/userSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { followArtist, unfollowArtist } from '@/store/slices/userSlice';

interface ArtistCardProps {
  artist: Artist;
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  const dispatch = useAppDispatch();
  const followedArtists = useAppSelector((state) => state.user.followedArtists);
  const isFollowing = followedArtists.includes(artist.id);

  const handleFollow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFollowing) {
      dispatch(unfollowArtist(artist.id));
    } else {
      dispatch(followArtist(artist.id));
    }
  };

  return (
    <Link href={`/artists/${artist.id}`} className="block group">
      <article className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition-colors text-center">
        <div className="relative w-32 h-32 mx-auto mb-3">
          <Image
            src={artist.imageUrl}
            alt={artist.name}
            fill
            className="rounded-full object-cover group-hover:scale-105 transition-transform"
            sizes="128px"
          />
        </div>
        <h3 className="font-semibold mb-1">{artist.name}</h3>
        {artist.followers > 0 && (
          <p className="text-sm text-gray-400 mb-3">
            {artist.followers.toLocaleString()} plays
          </p>
        )}
        <button
          onClick={handleFollow}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            isFollowing
              ? 'bg-primary-500 hover:bg-primary-600'
              : 'bg-gray-700 hover:bg-gray-600'
          }`}
        >
          {isFollowing ? 'Following' : 'Follow'}
        </button>
      </article>
    </Link>
  );
}




