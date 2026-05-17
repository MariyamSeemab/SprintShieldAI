import { NextResponse } from 'next/server';
import { mockRecommendations } from '@/lib/mockData';

// Cache the response for 30 seconds
export const revalidate = 30;

export async function GET() {
  return NextResponse.json({
    success: true,
    data: mockRecommendations,
    timestamp: new Date().toISOString(),
  }, {
    headers: {
      'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
    },
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { recommendationId, action } = body;
  
  const recommendation = mockRecommendations.find(r => r.id === recommendationId);
  
  if (action === 'apply') {
    return NextResponse.json({
      success: true,
      message: `Recommendation "${recommendation?.title}" applied successfully`,
      data: {
        applied: true,
        changes: 'Workload redistributed, 2 tasks moved to available team members',
      },
    });
  }
  
  if (action === 'dismiss') {
    return NextResponse.json({
      success: true,
      message: 'Recommendation dismissed',
      data: mockRecommendations.filter(r => r.id !== recommendationId),
    });
  }
  
  return NextResponse.json({
    success: false,
    message: 'Invalid action',
  }, { status: 400 });
}

// Made with Bob
