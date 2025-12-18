import type { Metadata } from 'next';
import { getServerSideProps } from './page.server';
import ArtistsClient from './page.client';

// Cache artist list for 1 hour; individual artist pages are dynamic.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'MusicStream - Artists',
  description: 'Browse and follow artists on MusicStream and explore music discovered via Jamendo.',
};

export default async function ArtistsPage() {
  const data = await getServerSideProps();
  return <ArtistsClient {...data} />;
}




