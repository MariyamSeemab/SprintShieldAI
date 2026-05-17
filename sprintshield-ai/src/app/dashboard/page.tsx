"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, TrendingUp, Users, Brain, AlertTriangle, Zap, RefreshCw, ArrowLeft, LogOut, Upload, Database, CheckCircle, XCircle, ArrowRight, TrendingDown, Trophy, Sparkles } from "lucide-react";
import { GradientBackground } from "@/components/shared/GradientBackground";
import { GlassCard } from "@/components/shared/GlassCard";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { LoadingShimmer } from "@/components/shared/LoadingShimmer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { SprintHealth, RiskPrediction, TeamMember, AIRecommendation, RecommendationDetails } from "@/types";

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [userRole, setUserRole] = useState<string>('');
  const [userEmail, setUserEmail] = useState<string>('');
  const [userScenario, setUserScenario] = useState<string>('');
  const [sprintHealth, setSprintHealth] = useState<SprintHealth | null>(null);
  const [risks, setRisks] = useState<RiskPrediction[]>([]);
  const [teamWorkload, setTeamWorkload] = useState<TeamMember[]>([]);
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [selectedRecommendation, setSelectedRecommendation] = useState<string | null>(null);
  const [recommendationDetails, setRecommendationDetails] = useState<RecommendationDetails | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const fetchDashboardData = async () => {
    try {
      // Fetch with cache headers for better performance
      const [healthRes, risksRes, workloadRes, recsRes] = await Promise.all([
        fetch('/api/sprint-health', {
          next: { revalidate: 30 },
          cache: 'force-cache'
        }),
        fetch('/api/risk-predictions', {
          next: { revalidate: 30 },
          cache: 'force-cache'
        }),
        fetch('/api/team-workload', {
          next: { revalidate: 30 },
          cache: 'force-cache'
        }),
        fetch('/api/ai-recommendations', {
          next: { revalidate: 30 },
          cache: 'force-cache'
        }),
      ]);

      // Parse responses in parallel
      const [healthData, risksData, workloadData, recsData] = await Promise.all([
        healthRes.json(),
        risksRes.json(),
        workloadRes.json(),
        recsRes.json(),
      ]);

      setSprintHealth(healthData.data);
      setRisks(risksData.data);
      setTeamWorkload(workloadData.data);
      setRecommendations(recsData.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    // Check if user is authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    
    // Get user info
    const role = localStorage.getItem('userRole') || 'User';
    const email = localStorage.getItem('userEmail') || '';
    const scenario = localStorage.getItem('userScenario') || '';
    
    setUserRole(role);
    setUserEmail(email);
    setUserScenario(scenario);
    
    fetchDashboardData();
  }, [router]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchDashboardData();
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userScenario');
    router.push('/');
  };

  const getRoleBadgeColor = (role: string) => {
    const colors: Record<string, string> = {
      'Admin': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      'Project Manager': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      'Developer': 'bg-green-500/20 text-green-300 border-green-500/30',
      'Viewer': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    };
    return colors[role] || 'bg-gray-500/20 text-gray-300 border-gray-500/30';
  };

  const handleApplyRecommendation = async (id: string) => {
    try {
      const response = await fetch('/api/ai-recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recommendationId: id, action: 'apply' }),
      });
      
      const result = await response.json();
      if (result.success) {
        alert(`✅ ${result.message}`);
        fetchDashboardData();
      }
    } catch (error) {
      console.error('Error applying recommendation:', error);
    }
  };

  const handleDismissRecommendation = async (id: string) => {
    try {
      const response = await fetch('/api/ai-recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recommendationId: id, action: 'dismiss' }),
      });
      
      const result = await response.json();
      if (result.success) {
        setRecommendations(result.data);
      }
    } catch (error) {
      console.error('Error dismissing recommendation:', error);
    }
  };

  const getSeverityColor = (severity: string) => {
    const colors: Record<string, string> = {
      low: 'from-green-500 to-emerald-500',
      medium: 'from-yellow-500 to-orange-500',
      high: 'from-orange-500 to-red-500',
      critical: 'from-red-500 to-pink-500',
    };
    return colors[severity] || colors.medium;
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      low: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
      high: 'bg-red-500/20 text-red-300 border-red-500/30',
    };
    return colors[priority] || colors.medium;
  };

  const handleViewDetails = async (id: string) => {
    setSelectedRecommendation(id);
    setDetailsLoading(true);
    
    try {
      const response = await fetch(`/api/recommendation-details?id=${id}`);
      const result = await response.json();
      
      if (result.success) {
        setRecommendationDetails(result.data);
      }
    } catch (error) {
      console.error('Error fetching recommendation details:', error);
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleCloseDetails = () => {
    setSelectedRecommendation(null);
    setRecommendationDetails(null);
  };

  const handleUploadData = async () => {
    if (!uploadFile) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', uploadFile);
    formData.append('type', 'custom');
    formData.append('uploadedBy', userEmail);

    try {
      const response = await fetch('/api/data-upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      
      if (result.success) {
        alert(`✅ ${result.message}\nDataset ID: ${result.datasetId}`);
        setShowUploadDialog(false);
        setUploadFile(null);
        // Refresh dashboard to use new data
        fetchDashboardData();
      } else {
        alert(`❌ Upload failed: ${result.message}`);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('❌ Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const handleUseTestData = async () => {
    setUploading(true);
    
    // Create test data
    const testData = [
      {
        taskId: "TASK-001",
        title: "Implement user authentication",
        assignee: "John Doe",
        status: "completed",
        priority: "high",
        storyPoints: 8,
        completedDate: "2024-01-15"
      },
      {
        taskId: "TASK-002",
        title: "Design dashboard UI",
        assignee: "Jane Smith",
        status: "in_progress",
        priority: "high",
        storyPoints: 5,
        startDate: "2024-01-10"
      },
      {
        taskId: "TASK-003",
        title: "Setup CI/CD pipeline",
        assignee: "Bob Johnson",
        status: "completed",
        priority: "medium",
        storyPoints: 3,
        completedDate: "2024-01-12"
      },
      {
        taskId: "TASK-004",
        title: "Write API documentation",
        assignee: "Alice Williams",
        status: "todo",
        priority: "low",
        storyPoints: 2
      },
      {
        taskId: "TASK-005",
        title: "Implement data validation",
        assignee: "John Doe",
        status: "in_progress",
        priority: "high",
        storyPoints: 5,
        startDate: "2024-01-14"
      }
    ];

    // Convert to JSON blob
    const blob = new Blob([JSON.stringify(testData, null, 2)], { type: 'application/json' });
    const file = new File([blob], 'test-tasks-data.json', { type: 'application/json' });

    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'tasks');
    formData.append('uploadedBy', userEmail || 'test-user');

    try {
      const response = await fetch('/api/data-upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      
      if (result.success) {
        alert(`✅ Test data uploaded successfully!\n${result.message}\nDataset ID: ${result.datasetId}`);
        setShowUploadDialog(false);
        fetchDashboardData();
      } else {
        alert(`❌ Upload failed: ${result.message}`);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('❌ Failed to upload test data');
    } finally {
      setUploading(false);
    }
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
          className="flex justify-between items-start mb-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
                Sprint Dashboard
              </h1>
              <Badge className={getRoleBadgeColor(userRole)}>
                {userRole}
              </Badge>
            </div>
            <p className="text-gray-400 mb-2">Real-time insights and AI-powered recommendations</p>
            {userScenario && (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-white/50">Current Scenario:</span>
                <span className="text-blue-300">{userScenario}</span>
              </div>
            )}
            {userEmail && (
              <div className="flex items-center gap-2 text-xs text-white/40 mt-1">
                <span>Logged in as:</span>
                <code className="bg-white/5 px-2 py-0.5 rounded">{userEmail}</code>
              </div>
            )}
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => router.push('/')}
              variant="outline"
              className="border-cyan-500/30 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
            <Button
              onClick={() => {
                console.log('Navigating to gamification...');
                router.push('/gamification');
              }}
              variant="outline"
              className="border-yellow-500/30 text-yellow-400 hover:text-yellow-300 hover:bg-yellow-500/10"
              type="button"
            >
              <Trophy className="w-4 h-4 mr-2" />
              Gamification
            </Button>
            <Button
              onClick={() => {
                console.log('Navigating to AI insights...');
                router.push('/ai-insights');
              }}
              variant="outline"
              className="border-cyan-500/30 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
              type="button"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              AI Insights
            </Button>
            <Button
              onClick={() => router.push('/data-management')}
              variant="outline"
              className="border-purple-500/30 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
            >
              <Database className="w-4 h-4 mr-2" />
              Data Management
            </Button>
            <Button
              onClick={() => setShowUploadDialog(true)}
              variant="outline"
              className="border-green-500/30 text-green-400 hover:text-green-300 hover:bg-green-500/10"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Data
            </Button>
            <Button
              onClick={handleRefresh}
              disabled={refreshing}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-red-500/30 text-red-300 hover:bg-red-500/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </motion.div>

        {/* Sprint Health Score */}
        {sprintHealth && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <GlassCard className="p-8">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Shield className="w-8 h-8 text-blue-400" />
                    <h2 className="text-2xl font-bold text-white">Sprint Health Score</h2>
                  </div>
                  <p className="text-gray-400 mb-4">Overall sprint performance and health metrics</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Velocity</div>
                      <div className="text-2xl font-bold text-blue-400">
                        <AnimatedNumber value={sprintHealth.breakdown.velocity} suffix="%" />
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Quality</div>
                      <div className="text-2xl font-bold text-green-400">
                        <AnimatedNumber value={sprintHealth.breakdown.quality} suffix="%" />
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Team Morale</div>
                      <div className="text-2xl font-bold text-purple-400">
                        <AnimatedNumber value={sprintHealth.breakdown.teamMorale} suffix="%" />
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Risk Level</div>
                      <div className="text-2xl font-bold text-orange-400">
                        <AnimatedNumber value={sprintHealth.breakdown.riskLevel} suffix="%" />
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="relative w-32 h-32">
                    <svg className="transform -rotate-90 w-32 h-32">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="8"
                        fill="none"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 56}`}
                        strokeDashoffset={`${2 * Math.PI * 56 * (1 - sprintHealth.score / 100)}`}
                        className="transition-all duration-1000"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#667eea" />
                          <stop offset="100%" stopColor="#764ba2" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-white">
                          <AnimatedNumber value={sprintHealth.score} />
                        </div>
                        <div className="text-xs text-gray-400">Score</div>
                      </div>
                    </div>
                  </div>
                  <Badge className="mt-4 bg-green-500/20 text-green-300 border-green-500/30">
                    {sprintHealth.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Risk Predictions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-orange-400" />
            Risk Predictions
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {risks.map((risk, index) => (
              <motion.div
                key={risk.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <GlassCard className="p-6 h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getSeverityColor(risk.severity)} flex items-center justify-center mb-4`}>
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{risk.title}</h3>
                  <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-2">
                    <AnimatedNumber value={risk.probability} suffix="%" />
                  </div>
                  <p className="text-sm text-gray-400 mb-3">{risk.description}</p>
                  <Badge className={getPriorityColor(risk.severity)}>
                    {risk.severity.toUpperCase()}
                  </Badge>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Workload */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Users className="w-6 h-6 text-purple-400" />
            Team Workload
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teamWorkload.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className={`p-6 ${member.overloaded ? 'border-red-500/30' : ''}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                      {member.avatar}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{member.name}</h3>
                      {member.overloaded && (
                        <Badge className="bg-red-500/20 text-red-300 border-red-500/30 text-xs">
                          OVERLOADED
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Capacity</span>
                      <span className="text-white font-semibold">{member.capacity}h</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Assigned</span>
                      <span className={member.overloaded ? 'text-red-400 font-semibold' : 'text-white font-semibold'}>
                        {member.assigned}h
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Completed</span>
                      <span className="text-green-400 font-semibold">{member.completed}h</span>
                    </div>
                  </div>
                  
                  <div className="w-full bg-gray-800 rounded-full h-2 mb-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        member.overloaded ? 'bg-gradient-to-r from-red-500 to-orange-500' : 'bg-gradient-to-r from-blue-500 to-purple-500'
                      }`}
                      style={{ width: `${Math.min((member.assigned / member.capacity) * 100, 100)}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-400 text-right">
                    {Math.round((member.assigned / member.capacity) * 100)}% utilized
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Brain className="w-6 h-6 text-cyan-400" />
            AI Recommendations
          </h2>
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge className={getPriorityColor(rec.priority)}>
                          {rec.priority.toUpperCase()}
                        </Badge>
                        <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                          {rec.category.toUpperCase()}
                        </Badge>
                        <span className="text-xs text-gray-400">
                          {Math.round((Date.now() - new Date(rec.timestamp).getTime()) / 60000)}m ago
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">{rec.title}</h3>
                      <p className="text-gray-400 mb-3">{rec.description}</p>
                      <div className="flex items-center gap-2 text-sm text-green-400 mb-4">
                        <TrendingUp className="w-4 h-4" />
                        <span>{rec.impact}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <Zap className="w-4 h-4" />
                        <span>Confidence: {rec.confidence}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleApplyRecommendation(rec.id)}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      Apply
                    </Button>
                    <Button
                      onClick={() => handleViewDetails(rec.id)}
                      variant="outline"
                      className="border-blue-500/30 text-blue-300 hover:bg-blue-500/10"
                    >
                      View Details
                    </Button>
                    <Button
                      onClick={() => handleDismissRecommendation(rec.id)}
                      variant="outline"
                      className="border-gray-500/30 text-gray-400 hover:bg-gray-500/10"
                    >
                      Dismiss
                    </Button>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Upload Data Dialog */}
      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent className="sm:max-w-md bg-gray-900/95 border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <Upload className="w-5 h-5 text-green-400" />
              Upload Custom Data
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Upload your sprint data (JSON or CSV) to enhance AI recommendations
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="border-2 border-dashed border-gray-700 rounded-lg p-6 text-center hover:border-green-500/50 transition-colors">
              <input
                type="file"
                accept=".json,.csv"
                onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Database className="w-12 h-12 mx-auto mb-3 text-gray-500" />
                <p className="text-sm text-gray-400 mb-1">
                  {uploadFile ? uploadFile.name : 'Click to select file'}
                </p>
                <p className="text-xs text-gray-500">
                  Supports JSON and CSV formats
                </p>
              </label>
            </div>

            {uploadFile && (
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                <div className="flex items-center gap-2 text-sm text-green-400">
                  <CheckCircle className="w-4 h-4" />
                  <span>File ready: {uploadFile.name} ({(uploadFile.size / 1024).toFixed(2)} KB)</span>
                </div>
              </div>
            )}

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
              <p className="text-xs text-blue-300 mb-2">📋 Expected Data Format:</p>
              <ul className="text-xs text-gray-400 space-y-1 ml-4">
                <li>• Sprint data: sprintId, status, velocity, etc.</li>
                <li>• Team data: name, capacity, assigned hours</li>
                <li>• Task data: title, assignee, status, priority</li>
              </ul>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowUploadDialog(false);
                setUploadFile(null);
              }}
              className="border-gray-600 text-gray-400"
            >
              Cancel
            </Button>
            <Button
              onClick={handleUseTestData}
              disabled={uploading}
              variant="outline"
              className="border-blue-500/30 text-blue-300 hover:bg-blue-500/10"
            >
              {uploading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Loading...
                </>
              ) : (
                <>
                  <Database className="w-4 h-4 mr-2" />
                  Use Test Data
                </>
              )}
            </Button>
            <Button
              onClick={handleUploadData}
              disabled={!uploadFile || uploading}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              {uploading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Recommendation Details Dialog */}
      <Dialog open={selectedRecommendation !== null} onOpenChange={(open) => !open && handleCloseDetails()}>
        <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto bg-gray-900/95 border-gray-700">
          {detailsLoading ? (
            <div className="py-12 text-center">
              <RefreshCw className="w-8 h-8 mx-auto mb-4 animate-spin text-blue-400" />
              <p className="text-gray-400">Loading recommendation details...</p>
            </div>
          ) : recommendationDetails ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-white text-2xl flex items-center gap-3">
                  <Brain className="w-6 h-6 text-cyan-400" />
                  {recommendationDetails.recommendation.title}
                </DialogTitle>
                <DialogDescription className="text-gray-400 text-base">
                  {recommendationDetails.recommendation.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* Analysis Overview */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                    <div className="text-sm text-blue-300 mb-1">Data Points</div>
                    <div className="text-2xl font-bold text-white">{recommendationDetails.analysis.dataPoints}</div>
                  </div>
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                    <div className="text-sm text-green-300 mb-1">Accuracy</div>
                    <div className="text-2xl font-bold text-white">{recommendationDetails.analysis.historicalAccuracy}%</div>
                  </div>
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                    <div className="text-sm text-purple-300 mb-1">Similar Cases</div>
                    <div className="text-2xl font-bold text-white">{recommendationDetails.analysis.similarCases}</div>
                  </div>
                </div>

                {/* Suggested Actions */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    Suggested Actions
                  </h3>
                  <div className="space-y-3">
                    {recommendationDetails.suggestedActions.map((action, index) => (
                      <div key={action.id} className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold text-white">{index + 1}. {action.title}</h4>
                          <div className="flex gap-2">
                            <Badge className={`text-xs ${action.effort === 'low' ? 'bg-green-500/20 text-green-300' : action.effort === 'medium' ? 'bg-yellow-500/20 text-yellow-300' : 'bg-red-500/20 text-red-300'}`}>
                              {action.effort} effort
                            </Badge>
                            <Badge className={`text-xs ${action.impact === 'high' ? 'bg-green-500/20 text-green-300' : action.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-300' : 'bg-blue-500/20 text-blue-300'}`}>
                              {action.impact} impact
                            </Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-400 mb-2">{action.description}</p>
                        <div className="text-xs text-gray-500">⏱️ Estimated time: {action.estimatedTime}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Risks */}
                {recommendationDetails.risks.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-orange-400" />
                      Potential Risks
                    </h3>
                    <div className="space-y-2">
                      {recommendationDetails.risks.map((risk, index) => (
                        <div key={index} className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-orange-300">{risk.title}</span>
                            <span className="text-sm text-orange-400">{risk.probability}% probability</span>
                          </div>
                          <p className="text-sm text-gray-400">💡 Mitigation: {risk.mitigation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Expected Outcomes */}
                {recommendationDetails.expectedOutcome.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-green-400" />
                      Expected Outcomes
                    </h3>
                    <div className="space-y-2">
                      {recommendationDetails.expectedOutcome.map((outcome, index) => (
                        <div key={index} className="bg-gray-800/50 border border-gray-700 rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <span className="text-white font-medium">{outcome.metric}</span>
                            <div className="flex items-center gap-4">
                              <span className="text-sm text-gray-400">{outcome.before}</span>
                              <ArrowRight className="w-4 h-4 text-gray-500" />
                              <span className="text-sm text-white font-semibold">{outcome.after}</span>
                              <Badge className={outcome.improvement > 0 ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}>
                                {outcome.improvement > 0 ? '+' : ''}{outcome.improvement}
                                {outcome.improvement > 0 ? <TrendingUp className="w-3 h-3 inline ml-1" /> : <TrendingDown className="w-3 h-3 inline ml-1" />}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={handleCloseDetails}
                  className="border-gray-600 text-gray-400"
                >
                  Close
                </Button>
                <Button
                  onClick={() => {
                    handleApplyRecommendation(recommendationDetails.recommendation.id);
                    handleCloseDetails();
                  }}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Apply Recommendation
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Made with Bob
