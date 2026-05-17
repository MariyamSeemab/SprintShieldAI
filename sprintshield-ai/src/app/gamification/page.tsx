"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Award, Flame, TrendingUp, Star, Crown, Zap, Target, Medal, Gift, ArrowLeft, RefreshCw, ChevronRight } from "lucide-react";
import { GradientBackground } from "@/components/shared/GradientBackground";
import { GlassCard } from "@/components/shared/GlassCard";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { LoadingShimmer } from "@/components/shared/LoadingShimmer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Achievement, UserGamification, LeaderboardEntry, SprintStreak, PerformanceReward } from "@/types";

export default function GamificationPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [userGamification, setUserGamification] = useState<UserGamification | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [streak, setStreak] = useState<SprintStreak | null>(null);
  const [rewards, setRewards] = useState<PerformanceReward[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  const fetchGamificationData = async () => {
    try {
      const [userRes, leaderboardRes, streakRes, rewardsRes, achievementsRes] = await Promise.all([
        fetch('/api/gamification?type=user'),
        fetch('/api/gamification?type=leaderboard'),
        fetch('/api/gamification?type=streak'),
        fetch('/api/gamification?type=rewards'),
        fetch('/api/gamification?type=achievements'),
      ]);

      const userData = await userRes.json();
      const leaderboardData = await leaderboardRes.json();
      const streakData = await streakRes.json();
      const rewardsData = await rewardsRes.json();
      const achievementsData = await achievementsRes.json();

      setUserGamification(userData.data);
      setLeaderboard(leaderboardData.data);
      setStreak(streakData.data);
      setRewards(rewardsData.data);
      setAchievements(achievementsData.data);
    } catch (error) {
      console.error('Error fetching gamification data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    
    fetchGamificationData();
  }, [router]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchGamificationData();
  };

  const getTierColor = (tier: string) => {
    const colors: Record<string, string> = {
      bronze: 'from-orange-600 to-orange-400',
      silver: 'from-gray-400 to-gray-200',
      gold: 'from-yellow-500 to-yellow-300',
      platinum: 'from-purple-500 to-pink-400',
    };
    return colors[tier] || colors.bronze;
  };

  const getRarityColor = (rarity: string) => {
    const colors: Record<string, string> = {
      common: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
      rare: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      epic: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      legendary: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    };
    return colors[rarity] || colors.common;
  };

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-green-400" />;
    if (trend === 'down') return <TrendingUp className="w-4 h-4 text-red-400 rotate-180" />;
    return <div className="w-4 h-4 bg-gray-500 rounded-full" />;
  };

  if (loading) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-[#0a0a0f]">
        <GradientBackground />
        <div className="relative z-10 container mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <LoadingShimmer key={i} className="h-64" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a0f]">
      <GradientBackground />
      
      <div className="relative z-10 container mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-yellow-100 to-orange-200 bg-clip-text text-transparent mb-2">
              Gamification Hub
            </h1>
            <p className="text-gray-400">Track your achievements, compete with your team, and earn rewards</p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => {
                console.log('Navigating to dashboard...');
                router.push('/dashboard');
              }}
              variant="outline"
              className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
              type="button"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <Button
              onClick={handleRefresh}
              disabled={refreshing}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              type="button"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </motion.div>

        {/* User Stats Overview */}
        {userGamification && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <GlassCard className="p-8">
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <Crown className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">
                    <AnimatedNumber value={userGamification.level} />
                  </div>
                  <div className="text-sm text-gray-400">Level</div>
                  <Progress value={(userGamification.totalPoints / userGamification.nextLevelPoints) * 100} className="mt-2" />
                  <div className="text-xs text-gray-500 mt-1">
                    {userGamification.totalPoints} / {userGamification.nextLevelPoints} XP
                  </div>
                </div>

                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                    <Star className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">
                    <AnimatedNumber value={userGamification.totalPoints} />
                  </div>
                  <div className="text-sm text-gray-400">Total Points</div>
                </div>

                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                    <Flame className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">
                    <AnimatedNumber value={userGamification.currentStreak} />
                  </div>
                  <div className="text-sm text-gray-400">Day Streak</div>
                  <div className="text-xs text-orange-400 mt-1">
                    Best: {userGamification.longestStreak} days
                  </div>
                </div>

                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                    <Trophy className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">
                    <AnimatedNumber value={userGamification.achievements.length} />
                  </div>
                  <div className="text-sm text-gray-400">Achievements</div>
                  <div className="text-xs text-green-400 mt-1">
                    Rank #{userGamification.rank}
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Leaderboard */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Medal className="w-6 h-6 text-yellow-400" />
              Team Leaderboard
            </h2>
            <GlassCard className="p-6">
              <div className="space-y-3">
                {leaderboard.map((entry, index) => (
                  <motion.div
                    key={entry.userId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex items-center gap-4 p-4 rounded-lg ${
                      entry.userId === 'user-1' ? 'bg-blue-500/10 border border-blue-500/30' : 'bg-white/5'
                    }`}
                  >
                    <div className={`text-2xl font-bold ${
                      entry.rank === 1 ? 'text-yellow-400' :
                      entry.rank === 2 ? 'text-gray-300' :
                      entry.rank === 3 ? 'text-orange-400' :
                      'text-gray-500'
                    }`}>
                      #{entry.rank}
                    </div>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-2xl">
                      {entry.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">{entry.userName}</span>
                        {getTrendIcon(entry.trend)}
                        {entry.rankChange !== 0 && (
                          <span className={`text-xs ${entry.rankChange > 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {entry.rankChange > 0 ? '+' : ''}{entry.rankChange}
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-400">
                        Level {entry.level} • {entry.achievements} achievements
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-white">
                        <AnimatedNumber value={entry.points} />
                      </div>
                      <div className="text-xs text-gray-400">points</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Sprint Streak */}
          {streak && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Flame className="w-6 h-6 text-orange-400" />
                Sprint Completion Streak
              </h2>
              <GlassCard className="p-6">
                <div className="text-center mb-6">
                  <div className="text-6xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-2">
                    <AnimatedNumber value={streak.currentStreak} />
                  </div>
                  <div className="text-gray-400 mb-1">Days in a row</div>
                  <div className="text-sm text-orange-400">
                    🏆 Personal best: {streak.longestStreak} days
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    Streak bonus: +{streak.streakBonus} points
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-white mb-2">Streak Milestones</h3>
                  {streak.milestones.map((milestone, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        milestone.unlocked ? 'bg-green-500/10 border border-green-500/30' : 'bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          milestone.unlocked ? 'bg-green-500/20' : 'bg-gray-500/20'
                        }`}>
                          {milestone.unlocked ? '✓' : milestone.streak}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-white">
                            {milestone.streak} Day Streak
                          </div>
                          <div className="text-xs text-gray-400">{milestone.reward}</div>
                        </div>
                      </div>
                      {milestone.unlocked && (
                        <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                          Unlocked
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          )}
        </div>

        {/* Achievements Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Award className="w-6 h-6 text-purple-400" />
            Achievements
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <GlassCard className={`p-6 ${achievement.unlockedAt ? 'border-2 border-purple-500/30' : 'opacity-60'}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className={`text-4xl w-16 h-16 rounded-xl bg-gradient-to-br ${getTierColor(achievement.tier)} flex items-center justify-center`}>
                      {achievement.icon}
                    </div>
                    <Badge className={getRarityColor(achievement.rarity)}>
                      {achievement.rarity}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">{achievement.name}</h3>
                  <p className="text-sm text-gray-400 mb-3">{achievement.description}</p>
                  
                  {achievement.unlockedAt ? (
                    <div className="flex items-center justify-between">
                      <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                        Unlocked
                      </Badge>
                      <div className="text-sm text-yellow-400">+{achievement.points} pts</div>
                    </div>
                  ) : achievement.progress !== undefined && achievement.maxProgress ? (
                    <div>
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>Progress</span>
                        <span>{achievement.progress} / {achievement.maxProgress}</span>
                      </div>
                      <Progress value={(achievement.progress / achievement.maxProgress) * 100} />
                    </div>
                  ) : (
                    <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30">
                      Locked
                    </Badge>
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Rewards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Gift className="w-6 h-6 text-pink-400" />
            Recent Rewards
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {rewards.map((reward, index) => (
              <motion.div
                key={reward.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard className="p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-3xl">{reward.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-white">{reward.title}</h3>
                      <p className="text-xs text-gray-400">{reward.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className={getRarityColor(reward.rarity)}>
                      {reward.rarity}
                    </Badge>
                    <div className="text-lg font-bold text-yellow-400">
                      +{reward.value}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Made with Bob