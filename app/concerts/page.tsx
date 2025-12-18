import { getServerSideProps } from './page.server';
import ConcertsClient from './page.client';

export default async function ConcertsPage() {
  const data = await getServerSideProps();
  return <ConcertsClient {...data} />;
}




