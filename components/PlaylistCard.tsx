'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Playlist } from '@/store/slices/playlistSlice';

interface PlaylistCardProps {
  playlist: Playlist;
}

export default function PlaylistCard({ playlist }: PlaylistCardProps) {
  return (
    <Link href={`/playlists/${playlist.id}`} className="block group">
      <article className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition-colors">
        <div className="relative aspect-square mb-3">
          <Image
            src={playlist.imageUrl}
            alt={playlist.name}
            fill
            className="rounded object-cover group-hover:scale-105 transition-transform"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <h3 className="font-semibold truncate mb-1">{playlist.name}</h3>
        <p className="text-sm text-gray-400 line-clamp-2">{playlist.description}</p>
        <p className="text-xs text-gray-500 mt-2">{playlist.songs.length} songs</p>
      </article>
    </Link>
  );
}




