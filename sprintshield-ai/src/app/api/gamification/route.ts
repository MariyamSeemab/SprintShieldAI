import { NextResponse } from 'next/server';
import { Achievement, UserGamification, LeaderboardEntry, SprintStreak, PerformanceReward } from '@/types';

// Mock gamification data
const mockAchievements: Achievement[] = [
  {
    id: 'ach-1',
    name: 'Sprint Master',
    description: 'Complete 10 sprints successfully',
    icon: '🏆',
    category: 'sprint',
    tier: 'gold',
    points: 500,
    unlockedAt: new Date('2024-01-15'),
    progress: 10,
    maxProgress: 10,
    rarity: 'epic'
  },
  {
    id: 'ach-2',
    name: 'Team Player',
    description: 'Help 5 team members complete their tasks',
    icon: '🤝',
    category: 'collaboration',
    tier: 'silver',
    points: 300,
    unlockedAt: new Date('2024-01-10'),
    progress: 5,
    maxProgress: 5,
    rarity: 'rare'
  },
  {
    id: 'ach-3',
    name: 'Velocity Champion',
    description: 'Achieve 120% velocity for 3 consecutive sprints',
    icon: '⚡',
    category: 'velocity',
    tier: 'platinum',
    points: 1000,
    progress: 2,
    maxProgress: 3,
    rarity: 'legendary'
  },
  {
    id: 'ach-4',
    name: 'Quality Guardian',
    description: 'Maintain 0 bugs for an entire sprint',
    icon: '🛡️',
    category: 'quality',
    tier: 'gold',
    points: 750,
    unlockedAt: new Date('2024-01-12'),
    progress: 1,
    maxProgress: 1,
    rarity: 'epic'
  },
  {
    id: 'ach-5',
    name: 'Early Bird',
    description: 'Complete tasks 2 days before deadline 5 times',
    icon: '🌅',
    category: 'sprint',
    tier: 'bronze',
    points: 200,
    progress: 3,
    maxProgress: 5,
    rarity: 'common'
  },
  {
    id: 'ach-6',
    name: 'Risk Mitigator',
    description: 'Successfully prevent 10 predicted risks',
    icon: '🎯',
    category: 'sprint',
    tier: 'gold',
    points: 600,
    progress: 7,
    maxProgress: 10,
    rarity: 'rare'
  }
];

const mockUserGamification: UserGamification = {
  userId: 'user-1',
  level: 12,
  totalPoints: 4850,
  currentStreak: 8,
  longestStreak: 15,
  achievements: mockAchievements.filter(a => a.unlockedAt),
  badges: [
    {
      id: 'badge-1',
      name: 'Sprint Veteran',
      icon: '🎖️',
      color: 'from-yellow-500 to-orange-500',
      earnedAt: new Date('2024-01-01'),
      description: 'Completed 50+ sprints'
    },
    {
      id: 'badge-2',
      name: 'AI Enthusiast',
      icon: '🤖',
      color: 'from-blue-500 to-purple-500',
      earnedAt: new Date('2024-01-08'),
      description: 'Applied 25+ AI recommendations'
    },
    {
      id: 'badge-3',
      name: 'Team Leader',
      icon: '👑',
      color: 'from-purple-500 to-pink-500',
      earnedAt: new Date('2024-01-14'),
      description: 'Led team to 95%+ success rate'
    }
  ],
  rank: 3,
  nextLevelPoints: 5000
};

const mockLeaderboard: LeaderboardEntry[] = [
  {
    rank: 1,
    userId: 'user-101',
    userName: 'Sarah Chen',
    avatar: '👩‍💻',
    points: 6250,
    level: 15,
    achievements: 18,
    sprintsCompleted: 42,
    trend: 'up',
    rankChange: 2
  },
  {
    rank: 2,
    userId: 'user-102',
    userName: 'Marcus Johnson',
    avatar: '👨‍💼',
    points: 5890,
    level: 14,
    achievements: 16,
    sprintsCompleted: 38,
    trend: 'stable',
    rankChange: 0
  },
  {
    rank: 3,
    userId: 'user-1',
    userName: 'You',
    avatar: '🎯',
    points: 4850,
    level: 12,
    achievements: 14,
    sprintsCompleted: 35,
    trend: 'up',
    rankChange: 1
  },
  {
    rank: 4,
    userId: 'user-103',
    userName: 'Emily Rodriguez',
    avatar: '👩‍🔬',
    points: 4720,
    level: 12,
    achievements: 13,
    sprintsCompleted: 33,
    trend: 'down',
    rankChange: -1
  },
  {
    rank: 5,
    userId: 'user-104',
    userName: 'David Kim',
    avatar: '👨‍🎨',
    points: 4350,
    level: 11,
    achievements: 12,
    sprintsCompleted: 30,
    trend: 'up',
    rankChange: 3
  }
];

const mockStreak: SprintStreak = {
  currentStreak: 8,
  longestStreak: 15,
  lastSprintDate: new Date('2024-01-15'),
  streakBonus: 80,
  milestones: [
    { streak: 5, reward: '+50 points', unlocked: true },
    { streak: 10, reward: 'Bronze Badge', unlocked: false },
    { streak: 15, reward: '+200 points', unlocked: false },
    { streak: 20, reward: 'Silver Badge', unlocked: false },
    { streak: 30, reward: 'Gold Badge', unlocked: false }
  ]
};

const mockRewards: PerformanceReward[] = [
  {
    id: 'reward-1',
    type: 'points',
    title: 'Sprint Completed',
    description: 'Successfully completed Sprint #42',
    value: 100,
    earnedAt: new Date('2024-01-15'),
    icon: '✅',
    rarity: 'common'
  },
  {
    id: 'reward-2',
    type: 'achievement',
    title: 'Quality Guardian Unlocked',
    description: 'Maintained zero bugs for entire sprint',
    value: 750,
    earnedAt: new Date('2024-01-12'),
    icon: '🛡️',
    rarity: 'epic'
  },
  {
    id: 'reward-3',
    type: 'badge',
    title: 'Team Leader Badge',
    description: 'Led team to 95%+ success rate',
    value: 500,
    earnedAt: new Date('2024-01-14'),
    icon: '👑',
    rarity: 'rare'
  },
  {
    id: 'reward-4',
    type: 'bonus',
    title: 'Streak Bonus',
    description: '8-day completion streak',
    value: 80,
    earnedAt: new Date('2024-01-15'),
    icon: '🔥',
    rarity: 'common'
  }
];

// Cache the response for 30 seconds
export const revalidate = 30;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');

  const cacheHeaders = {
    'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
  };

  switch (type) {
    case 'achievements':
      return NextResponse.json({
        success: true,
        data: mockAchievements
      }, { headers: cacheHeaders });
    
    case 'user':
      return NextResponse.json({
        success: true,
        data: mockUserGamification
      }, { headers: cacheHeaders });
    
    case 'leaderboard':
      return NextResponse.json({
        success: true,
        data: mockLeaderboard
      }, { headers: cacheHeaders });
    
    case 'streak':
      return NextResponse.json({
        success: true,
        data: mockStreak
      }, { headers: cacheHeaders });
    
    case 'rewards':
      return NextResponse.json({
        success: true,
        data: mockRewards
      }, { headers: cacheHeaders });
    
    default:
      return NextResponse.json({
        success: true,
        data: {
          user: mockUserGamification,
          leaderboard: mockLeaderboard.slice(0, 5),
          streak: mockStreak,
          recentRewards: mockRewards.slice(0, 3)
        }
      }, { headers: cacheHeaders });
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  const { action, achievementId } = body;

  if (action === 'claim_reward') {
    return NextResponse.json({
      success: true,
      message: 'Reward claimed successfully!',
      points: 100
    });
  }

  if (action === 'unlock_achievement') {
    return NextResponse.json({
      success: true,
      message: 'Achievement unlocked!',
      achievement: mockAchievements.find(a => a.id === achievementId)
    });
  }

  return NextResponse.json({
    success: false,
    message: 'Invalid action'
  }, { status: 400 });
}

// Made with Bob