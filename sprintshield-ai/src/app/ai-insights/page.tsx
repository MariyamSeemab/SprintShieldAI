"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Brain, TrendingUp, AlertCircle, Lightbulb, ArrowLeft, RefreshCw, Zap, Target, BarChart3, Activity } from "lucide-react";
import { GradientBackground } from "@/components/shared/GradientBackground";
import { GlassCard } from "@/components/shared/GlassCard";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { LoadingShimmer } from "@/components/shared/LoadingShimmer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AIModel, PredictiveAnalytics, AIInsight, MLPrediction } from "@/types";

export default function AIInsightsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [models, setModels] = useState<AIModel[]>([]);
  const [analytics, setAnalytics] = useState<PredictiveAnalytics | null>(null);
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [predictions, setPredictions] = useState<MLPrediction[]>([]);

  const fetchAIData = async () => {
    try {
      const [modelsRes, analyticsRes, insightsRes, predictionsRes] = await Promise.all([
        fetch('/api/ai-advanced?type=models'),
        fetch('/api/ai-advanced?type=predictive-analytics'),
        fetch('/api/ai-advanced?type=insights'),
        fetch('/api/ai-advanced?type=predictions'),
      ]);

      const modelsData = await modelsRes.json();
      const analyticsData = await analyticsRes.json();
      const insightsData = await insightsRes.json();
      const predictionsData = await predictionsRes.json();

      setModels(modelsData.data);
      setAnalytics(analyticsData.data);
      setInsights(insightsData.data);
      setPredictions(predictionsData.data);
    } catch (error) {
      console.error('Error fetching AI data:', error);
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
    
    fetchAIData();
  }, [router]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchAIData();
  };

  const getModelStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      active: 'bg-green-500/20 text-green-300 border-green-500/30',
      training: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
      inactive: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
    };
    return colors[status] || colors.inactive;
  };

  const getImpactColor = (impact: string) => {
    const colors: Record<string, string> = {
      low: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
      high: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
      critical: 'bg-red-500/20 text-red-300 border-red-500/30',
    };
    return colors[impact] || colors.medium;
  };

  const getInsightIcon = (type: string) => {
    const icons: Record<string, any> = {
      pattern: BarChart3,
      anomaly: AlertCircle,
      prediction: TrendingUp,
      recommendation: Lightbulb,
    };
    const Icon = icons[type] || Brain;
    return <Icon className="w-5 h-5" />;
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
            <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent mb-2">
              AI Insights & Analytics
            </h1>
            <p className="text-gray-400">Advanced machine learning predictions and intelligent recommendations</p>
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

        {/* Predictive Analytics Overview */}
        {analytics && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-green-400" />
              Predictive Analytics
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <GlassCard className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Sprint Success</div>
                    <div className="text-2xl font-bold text-white">
                      <AnimatedNumber value={analytics.sprintSuccessProbability} suffix="%" />
                    </div>
                  </div>
                </div>
                <Progress value={analytics.sprintSuccessProbability} className="h-2" />
              </GlassCard>

              {analytics.velocityForecast.slice(0, 3).map((forecast, index) => (
                <GlassCard key={index} className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <Activity className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Week {forecast.week} Velocity</div>
                      <div className="text-2xl font-bold text-white">
                        <AnimatedNumber value={forecast.predicted} />
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">
                    Confidence: {Math.round(forecast.confidence * 100)}%
                  </div>
                </GlassCard>
              ))}
            </div>

            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Team Performance Trends</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {analytics.teamPerformanceTrend.map((trend, index) => (
                  <div key={index} className="bg-white/5 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-2">{trend.metric}</div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg font-bold text-white">{trend.current}</span>
                      <span className="text-sm text-gray-400">→</span>
                      <span className="text-lg font-bold text-blue-400">{trend.predicted}</span>
                    </div>
                    <Badge className={
                      trend.trend === 'improving' ? 'bg-green-500/20 text-green-300 border-green-500/30' :
                      trend.trend === 'declining' ? 'bg-red-500/20 text-red-300 border-red-500/30' :
                      'bg-gray-500/20 text-gray-300 border-gray-500/30'
                    }>
                      {trend.trend}
                    </Badge>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* AI Models */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Brain className="w-6 h-6 text-purple-400" />
            Active AI Models
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {models.map((model, index) => (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{model.name}</h3>
                      <p className="text-sm text-gray-400">v{model.version}</p>
                    </div>
                    <Badge className={getModelStatusColor(model.status)}>
                      {model.status}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Accuracy</div>
                      <div className="text-xl font-bold text-green-400">
                        <AnimatedNumber value={model.accuracy} suffix="%" />
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Precision</div>
                      <div className="text-xl font-bold text-blue-400">
                        {(model.metrics.precision * 100).toFixed(1)}%
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-1">F1 Score</div>
                      <div className="text-xl font-bold text-purple-400">
                        {(model.metrics.f1Score * 100).toFixed(1)}%
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-gray-500">
                    Last trained: {new Date(model.lastTrained).toLocaleDateString()}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-yellow-400" />
            AI-Generated Insights
          </h2>
          <div className="space-y-4">
            {insights.map((insight, index) => (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                      insight.type === 'pattern' ? 'from-blue-500 to-cyan-500' :
                      insight.type === 'anomaly' ? 'from-orange-500 to-red-500' :
                      insight.type === 'prediction' ? 'from-green-500 to-emerald-500' :
                      'from-purple-500 to-pink-500'
                    } flex items-center justify-center flex-shrink-0`}>
                      {getInsightIcon(insight.type)}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-white">{insight.title}</h3>
                        <Badge className={getImpactColor(insight.impact)}>
                          {insight.impact} impact
                        </Badge>
                        <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                          {insight.type}
                        </Badge>
                      </div>

                      <p className="text-gray-400 mb-3">{insight.description}</p>

                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-yellow-400" />
                          <span className="text-sm text-gray-400">
                            Confidence: {Math.round(insight.confidence * 100)}%
                          </span>
                        </div>
                        <div className="text-sm text-gray-500">
                          Sources: {insight.dataSource.join(', ')}
                        </div>
                      </div>

                      {insight.actionable && insight.suggestedActions && (
                        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                          <h4 className="text-sm font-semibold text-blue-300 mb-2">Suggested Actions:</h4>
                          <ul className="space-y-1">
                            {insight.suggestedActions.map((action, idx) => (
                              <li key={idx} className="text-sm text-gray-400 flex items-start gap-2">
                                <span className="text-blue-400 mt-1">•</span>
                                <span>{action}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ML Predictions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-cyan-400" />
            Recent ML Predictions
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {predictions.map((prediction, index) => (
              <motion.div
                key={prediction.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white capitalize">
                      {prediction.predictionType.replace('_', ' ')}
                    </h3>
                    <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                      {Math.round(prediction.confidence * 100)}% confident
                    </Badge>
                  </div>

                  <div className="bg-white/5 rounded-lg p-4 mb-4">
                    <div className="text-sm text-gray-400 mb-2">Prediction Result</div>
                    <div className="text-2xl font-bold text-white">
                      {typeof prediction.result === 'object' ? 
                        JSON.stringify(prediction.result, null, 2).substring(0, 100) + '...' :
                        prediction.result
                      }
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">Key Factors:</h4>
                    <div className="space-y-2">
                      {prediction.factors.slice(0, 3).map((factor, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                          <span className="text-sm text-gray-400">{factor.name}</span>
                          <div className="flex items-center gap-2">
                            <Progress value={factor.importance * 100} className="w-20 h-2" />
                            <span className="text-xs text-gray-500">
                              {Math.round(factor.importance * 100)}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-xs text-gray-500 mt-4">
                    Generated: {new Date(prediction.timestamp).toLocaleString()}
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