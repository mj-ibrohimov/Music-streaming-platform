import { getServerSideProps } from './page.server';
import PlaylistsClient from './page.client';

export default async function PlaylistsPage() {
  const data = await getServerSideProps();
  return <PlaylistsClient {...data} />;
}




