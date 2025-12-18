import { NextRequest, NextResponse } from 'next/server';
import { isJamendoConfigured } from '@/utils/jamendo';

export async function GET(_request: NextRequest) {
  const hasClientId = !!process.env.JAMENDO_CLIENT_ID;

  return NextResponse.json({
    ok: true,
    hasClientId,
    jamendoConfigured: isJamendoConfigured(),
  });
}


