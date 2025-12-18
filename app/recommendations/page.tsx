import type { Metadata } from 'next';
import RecommendationsClient from './page.client';

export const metadata: Metadata = {
  title: 'MusicStream - Recommendations',
  description: 'Personalized music recommendations based on your listening history and followed artists.',
};

export default function RecommendationsPage() {
  return <RecommendationsClient />;
}




