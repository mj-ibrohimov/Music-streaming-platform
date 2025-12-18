import { getStaticProps } from './page.server';
import ArtistDetailClient from './page.client';

export async function generateStaticParams() {
  return [
    // The Weeknd
    { id: '1Xyo4u8uXC1ZmMpatF05PJ' },
    // Harry Styles
    { id: '6KImCVD70vtIoJWnq6nGn3' },
    // Dua Lipa
    { id: '6M2wZ9GZgrQXHCFfjv46we' },
  ];
}

export default async function ArtistDetailPage({ params }: { params: { id: string } }) {
  const data = await getStaticProps(params.id);
  return <ArtistDetailClient {...data} />;
}

