import type { Metadata } from 'next';
import { getServerSideProps } from './page.server';
import ConcertsClient from './page.client';

// Concert data is synthetic based on featured artists; cache for 1 hour.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'MusicStream - Concerts',
  description: 'Browse upcoming synthetic concert dates generated from featured artists.',
};

export default async function ConcertsPage() {
  const data = await getServerSideProps();
  return <ConcertsClient {...data} />;
}




