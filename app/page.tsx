import { getServerSideProps } from './page.server';
import HomeClient from './page.client';

export default async function Home() {
  const data = await getServerSideProps();
  return <HomeClient {...data} />;
}




