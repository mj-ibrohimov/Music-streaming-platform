'use client';

import Image from 'next/image';
import { Song } from '@/store/slices/musicPlayerSlice';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import { formatTime } from '@/utils/formatTime';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleLikedTrack } from '@/store/slices/userSlice';

interface SongCardProps {
  song: Song;
  onPlay?: (song: Song) => void;
}

export default function SongCard({ song, onPlay }: SongCardProps) {
  const { playSong, currentSong, isPlaying } = useMusicPlayer();
  const dispatch = useAppDispatch();
  const likedTracks = useAppSelector((state) => state.user.likedTracks);
  const isCurrentSong = currentSong?.id === song.id;
  const isLiked = likedTracks.includes(song.id);

  const handlePlay = () => {
    if (onPlay) {
      onPlay(song);
    } else {
      playSong(song);
    }
  };

  const handleToggleLike = (event: React.MouseEvent) => {
    event.stopPropagation();
    dispatch(toggleLikedTrack(song.id));
  };

  return (
    <article
      className={`flex items-center gap-4 p-3 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer ${
        isCurrentSong && isPlaying ? 'bg-gray-800' : ''
      }`}
      onClick={handlePlay}
    >
      <div className="relative w-12 h-12 flex-shrink-0">
        <Image
          src={song.imageUrl}
          alt={song.title}
          fill
          className="rounded object-cover"
          sizes="48px"
        />
        {isCurrentSong && isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-medium truncate">{song.title}</h3>
        <p className="text-sm text-gray-400 truncate">{song.artist}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleToggleLike}
          aria-label={isLiked ? 'Unlike track' : 'Like track'}
          className="text-gray-400 hover:text-primary-500 transition-colors"
        >
          {isLiked ? (
            <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path
                d="M11.645 5.007L12 5.354l.355-.347a5.25 5.25 0 017.43 7.43L12 20.222l-7.785-7.786a5.25 5.25 0 017.43-7.43z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
        <span className="text-sm text-gray-400">{formatTime(song.duration)}</span>
      </div>
    </article>
  );
}


