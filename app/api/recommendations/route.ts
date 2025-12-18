import { NextRequest, NextResponse } from 'next/server';
import { Song } from '@/store/slices/musicPlayerSlice';
import { isJamendoConfigured, jmdRecommendations } from '@/utils/jamendo';

async function getFallbackRecommendations(): Promise<Song[]> {
  return [];
}

export async function POST(request: NextRequest) {
  try {
    let body: any;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Invalid JSON body' },
        { status: 400 },
      );
    }

    const { history = [], followedArtists = [] } = body || {};

    let recommendations: Song[] = [];

    if (isJamendoConfigured() && process.env.NODE_ENV !== 'test') {
      recommendations = await jmdRecommendations(history, followedArtists, 20);
    } else {
      recommendations = await getFallbackRecommendations();
    }

    return NextResponse.json({ recommendations });
  } catch (error) {
    console.error('RECOMMENDATIONS_ERROR', error);
    return NextResponse.json(
      { error: 'Failed to generate recommendations' },
      { status: 500 },
    );
  }
}

