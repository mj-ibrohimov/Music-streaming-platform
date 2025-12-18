import type { Metadata } from 'next';
import { getServerSideProps } from './page.server';
import HomeClient from './page.client';

// Cache the home page data for 1 hour to speed up navigation.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'MusicStream - Home',
  description: 'Discover top tracks, popular songs, and manage your playlists on MusicStream.',
};

export default async function Home() {
  const data = await getServerSideProps();
  return <HomeClient {...data} />;
}




