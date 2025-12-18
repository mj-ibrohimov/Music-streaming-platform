import { getServerSideProps } from './page.server';
import ArtistsClient from './page.client';

export default async function ArtistsPage() {
  const data = await getServerSideProps();
  return <ArtistsClient {...data} />;
}




