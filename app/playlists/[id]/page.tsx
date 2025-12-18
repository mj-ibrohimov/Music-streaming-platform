import PlaylistDetailClient from './page.client';
import { getStaticProps } from './page.server';

// Dynamic playlist pages are based on user-created playlists stored locally.
// We don't pre-generate any params here because playlist IDs are created on the client.
export async function generateStaticParams() {
  return [];
}

export default async function PlaylistDetailPage({ params }: { params: { id: string } }) {
  const data = await getStaticProps(params.id);
  return <PlaylistDetailClient {...data} />;
}

