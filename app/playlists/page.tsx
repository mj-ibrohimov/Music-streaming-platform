import type { Metadata } from 'next';
import { getServerSideProps } from './page.server';
import PlaylistsClient from './page.client';

export const metadata: Metadata = {
  title: 'MusicStream - Playlists',
  description: 'Create, edit, share and manage your playlists on MusicStream.',
};

export default async function PlaylistsPage() {
  const data = await getServerSideProps();
  return <PlaylistsClient {...data} />;
}




