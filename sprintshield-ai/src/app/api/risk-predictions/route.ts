import { NextResponse } from 'next/server';
import { mockRiskPredictions } from '@/lib/mockData';

// Cache the response for 30 seconds
export const revalidate = 30;

export async function GET() {
  return NextResponse.json({
    success: true,
    data: mockRiskPredictions,
    timestamp: new Date().toISOString(),
  }, {
    headers: {
      'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
    },
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { riskId, action } = body;
  
  return NextResponse.json({
    success: true,
    message: `Risk ${riskId} ${action} successfully`,
    data: mockRiskPredictions.filter(r => r.id !== riskId),
  });
}

// Made with Bob
