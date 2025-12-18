'use client';

import { Artist } from '@/store/slices/userSlice';
import ArtistCard from '@/components/ArtistCard';
import { useEffect } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { setArtists } from '@/store/slices/userSlice';

interface ArtistsClientProps {
  artists: Artist[];
}

export default function ArtistsClient({ artists }: ArtistsClientProps) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setArtists(artists));
  }, [dispatch, artists]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Artists</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {artists.map((artist) => (
          <ArtistCard key={artist.id} artist={artist} />
        ))}
      </div>
    </div>
  );
}




