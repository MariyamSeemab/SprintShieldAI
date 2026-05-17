import { NextResponse } from 'next/server';
import { mockRecommendations } from '@/lib/mockData';

// Cache the response for 60 seconds
export const revalidate = 60;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const recommendationId = searchParams.get('id');

  if (!recommendationId) {
    return NextResponse.json({
      success: false,
      message: 'Recommendation ID is required',
    }, { status: 400 });
  }

  const recommendation = mockRecommendations.find(r => r.id === recommendationId);

  if (!recommendation) {
    return NextResponse.json({
      success: false,
      message: 'Recommendation not found',
    }, { status: 404 });
  }

  // Generate detailed analysis based on recommendation type
  const details = generateRecommendationDetails(recommendation);

  return NextResponse.json({
    success: true,
    data: details,
  }, {
    headers: {
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
    },
  });
}

function generateRecommendationDetails(recommendation: any) {
  const baseDetails = {
    id: recommendation.id,
    recommendation,
    analysis: {
      dataPoints: Math.floor(Math.random() * 500) + 100,
      historicalAccuracy: Math.floor(Math.random() * 20) + 75,
      similarCases: Math.floor(Math.random() * 50) + 10,
    },
  };

  // Category-specific details
  switch (recommendation.category) {
    case 'resource':
      return {
        ...baseDetails,
        suggestedActions: [
          {
            id: 'action_1',
            title: 'Redistribute 2 tasks from Marcus to Sarah',
            description: 'Move "API Integration" and "Database Schema Update" tasks to Sarah who has 15h available capacity',
            effort: 'low',
            impact: 'high',
            estimatedTime: '15 minutes',
          },
          {
            id: 'action_2',
            title: 'Schedule workload review meeting',
            description: 'Conduct a 30-minute team sync to discuss task distribution and identify bottlenecks',
            effort: 'low',
            impact: 'medium',
            estimatedTime: '30 minutes',
          },
          {
            id: 'action_3',
            title: 'Enable pair programming for complex tasks',
            description: 'Pair Marcus with Aisha on the most complex remaining tasks to share knowledge and reduce individual burden',
            effort: 'medium',
            impact: 'high',
            estimatedTime: '2 hours setup',
          },
        ],
        risks: [
          {
            title: 'Task handover delays',
            probability: 25,
            mitigation: 'Ensure proper documentation and knowledge transfer session',
          },
          {
            title: 'Team resistance to change',
            probability: 15,
            mitigation: 'Communicate benefits clearly and involve team in decision',
          },
        ],
        expectedOutcome: [
          {
            metric: 'Marcus Workload',
            before: 120,
            after: 100,
            improvement: -20,
          },
          {
            metric: 'Team Burnout Risk',
            before: 65,
            after: 30,
            improvement: -35,
          },
          {
            metric: 'Sprint Completion Probability',
            before: 78,
            after: 90,
            improvement: 12,
          },
        ],
      };

    case 'timeline':
      return {
        ...baseDetails,
        suggestedActions: [
          {
            id: 'action_1',
            title: 'Prioritize backend implementation',
            description: 'Allocate additional resources to complete backend API endpoints that are blocking integration testing',
            effort: 'medium',
            impact: 'high',
            estimatedTime: '1 day',
          },
          {
            id: 'action_2',
            title: 'Parallel testing preparation',
            description: 'Start preparing test cases and environment setup while backend work is in progress',
            effort: 'low',
            impact: 'medium',
            estimatedTime: '4 hours',
          },
          {
            id: 'action_3',
            title: 'Daily blocker standup',
            description: 'Add a quick 10-minute daily sync specifically for blocked tasks until resolved',
            effort: 'low',
            impact: 'medium',
            estimatedTime: '10 minutes daily',
          },
        ],
        risks: [
          {
            title: 'Backend delays cascade',
            probability: 45,
            mitigation: 'Set hard deadline and escalate if not met within 24 hours',
          },
          {
            title: 'Testing quality compromise',
            probability: 30,
            mitigation: 'Maintain minimum test coverage requirements',
          },
        ],
        expectedOutcome: [
          {
            metric: 'Sprint Delay Risk',
            before: 75,
            after: 25,
            improvement: -50,
          },
          {
            metric: 'Blocked Tasks',
            before: 3,
            after: 0,
            improvement: -3,
          },
          {
            metric: 'Team Velocity',
            before: 82,
            after: 95,
            improvement: 13,
          },
        ],
      };

    case 'scope':
      return {
        ...baseDetails,
        suggestedActions: [
          {
            id: 'action_1',
            title: 'Lock current sprint scope',
            description: 'Freeze all new feature additions and communicate scope lock to stakeholders',
            effort: 'low',
            impact: 'high',
            estimatedTime: '30 minutes',
          },
          {
            id: 'action_2',
            title: 'Move new requests to backlog',
            description: 'Transfer the 3 new feature requests to next sprint backlog with proper prioritization',
            effort: 'low',
            impact: 'high',
            estimatedTime: '20 minutes',
          },
          {
            id: 'action_3',
            title: 'Stakeholder communication',
            description: 'Send update to stakeholders explaining scope management and timeline for new features',
            effort: 'medium',
            impact: 'medium',
            estimatedTime: '1 hour',
          },
        ],
        risks: [
          {
            title: 'Stakeholder pushback',
            probability: 40,
            mitigation: 'Present data showing impact of scope creep on delivery',
          },
          {
            title: 'Team morale from saying no',
            probability: 20,
            mitigation: 'Emphasize focus on quality and sustainable pace',
          },
        ],
        expectedOutcome: [
          {
            metric: 'Sprint Health Score',
            before: 87,
            after: 95,
            improvement: 8,
          },
          {
            metric: 'Scope Creep Risk',
            before: 65,
            after: 15,
            improvement: -50,
          },
          {
            metric: 'On-time Delivery Probability',
            before: 75,
            after: 92,
            improvement: 17,
          },
        ],
      };

    case 'quality':
      return {
        ...baseDetails,
        suggestedActions: [
          {
            id: 'action_1',
            title: 'Schedule team code review session',
            description: 'Organize a 2-hour collaborative code review session to address quality concerns',
            effort: 'medium',
            impact: 'high',
            estimatedTime: '2 hours',
          },
          {
            id: 'action_2',
            title: 'Implement automated code quality checks',
            description: 'Add linting and static analysis tools to CI/CD pipeline',
            effort: 'high',
            impact: 'high',
            estimatedTime: '4 hours',
          },
          {
            id: 'action_3',
            title: 'Pair programming for bug fixes',
            description: 'Assign pairs to work on existing bugs to improve code quality and knowledge sharing',
            effort: 'medium',
            impact: 'medium',
            estimatedTime: '1 day',
          },
        ],
        risks: [
          {
            title: 'Time investment impact on velocity',
            probability: 35,
            mitigation: 'Focus on high-impact quality improvements first',
          },
          {
            title: 'Resistance to new processes',
            probability: 25,
            mitigation: 'Demonstrate quick wins and benefits',
          },
        ],
        expectedOutcome: [
          {
            metric: 'Code Quality Score',
            before: 72,
            after: 85,
            improvement: 13,
          },
          {
            metric: 'Bug Count',
            before: 23,
            after: 15,
            improvement: -8,
          },
          {
            metric: 'Technical Debt',
            before: 45,
            after: 32,
            improvement: -13,
          },
        ],
      };

    default:
      return {
        ...baseDetails,
        suggestedActions: [],
        risks: [],
        expectedOutcome: [],
      };
  }
}

// Made with Bob