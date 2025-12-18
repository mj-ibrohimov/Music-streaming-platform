'use client';

import Link from 'next/link';
import { Playlist } from '@/store/slices/playlistSlice';

interface PlaylistCardProps {
  playlist: Playlist;
  onEdit?: () => void;
  onDelete?: () => void;
  onShare?: () => void;
}

export default function PlaylistCard({ playlist, onEdit, onDelete, onShare }: PlaylistCardProps) {
  return (
    <article className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition-colors">
      <Link href={`/playlists/${playlist.id}`} className="block group">
        <div className="mb-3 w-20 h-20 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-xl font-bold text-white">
          {playlist.name ? playlist.name.charAt(0).toUpperCase() : 'P'}
        </div>
        <h3 className="font-semibold truncate mb-1">{playlist.name}</h3>
        <p className="text-sm text-gray-400 line-clamp-2">{playlist.description}</p>
        <p className="text-xs text-gray-500 mt-2">{playlist.songs.length} songs</p>
      </Link>

      {(onEdit || onDelete || onShare) && (
        <div className="mt-3 flex justify-between items-center text-xs text-gray-400">
          <span>{playlist.isPublic ? 'Public' : 'Private'}</span>
          <div className="flex gap-2">
            {onShare && (
              <button
                type="button"
                onClick={onShare}
                className="hover:text-blue-400 transition-colors"
              >
                Share
              </button>
            )}
            {onEdit && (
              <button
                type="button"
                onClick={onEdit}
                className="hover:text-primary-400 transition-colors"
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={onDelete}
                className="hover:text-red-400 transition-colors"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      )}
    </article>
  );
}




