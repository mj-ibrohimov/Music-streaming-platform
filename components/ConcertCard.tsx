'use client';

import Image from 'next/image';
import { Concert } from '@/store/slices/userSlice';
import { format } from 'date-fns';

interface ConcertCardProps {
  concert: Concert;
}

export default function ConcertCard({ concert }: ConcertCardProps) {
  const concertDate = new Date(concert.date);
  const isUpcoming = concertDate > new Date();

  return (
    <article className={`bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 transition-colors ${!isUpcoming ? 'opacity-60' : ''}`}>
      <div className="relative h-48">
        <Image
          src={concert.imageUrl}
          alt={`${concert.artistName} at ${concert.venue}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1">{concert.artistName}</h3>
        <p className="text-gray-400 mb-2">{concert.venue}</p>
        <p className="text-sm text-gray-500 mb-2">{concert.city}</p>
        <time className="text-sm font-medium text-primary-400">
          {format(concertDate, 'MMM dd, yyyy • h:mm a')}
        </time>
      </div>
    </article>
  );
}




