'use client';

import { Concert } from '@/store/slices/userSlice';
import ConcertCard from '@/components/ConcertCard';
import { useEffect } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { setConcerts } from '@/store/slices/userSlice';

interface ConcertsClientProps {
  concerts: Concert[];
}

export default function ConcertsClient({ concerts }: ConcertsClientProps) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setConcerts(concerts));
  }, [dispatch, concerts]);

  const upcomingConcerts = concerts.filter(
    (concert) => new Date(concert.date) > new Date()
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Upcoming Concerts</h1>
      {upcomingConcerts.length === 0 ? (
        <p className="text-gray-400">No upcoming concerts scheduled.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingConcerts.map((concert) => (
            <ConcertCard key={concert.id} concert={concert} />
          ))}
        </div>
      )}
    </div>
  );
}




