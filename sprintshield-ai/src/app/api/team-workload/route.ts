import { NextResponse } from 'next/server';
import { mockTeamWorkload } from '@/lib/mockData';

// Cache the response for 30 seconds
export const revalidate = 30;

export async function GET() {
  return NextResponse.json({
    success: true,
    data: mockTeamWorkload,
    timestamp: new Date().toISOString(),
  }, {
    headers: {
      'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
    },
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { memberId, action, taskId } = body;
  
  return NextResponse.json({
    success: true,
    message: `Workload ${action} for member ${memberId} successfully`,
    data: mockTeamWorkload,
  });
}

// Made with Bob
