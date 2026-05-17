import { NextResponse } from 'next/server';
import { mockSprintHealth } from '@/lib/mockData';

// Cache the response for 30 seconds
export const revalidate = 30;

export async function GET() {
  return NextResponse.json({
    success: true,
    data: mockSprintHealth,
    timestamp: new Date().toISOString(),
  }, {
    headers: {
      'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
    },
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  
  return NextResponse.json({
    success: true,
    message: 'Sprint health updated successfully',
    data: {
      ...mockSprintHealth,
      ...body,
    },
  });
}

// Made with Bob
