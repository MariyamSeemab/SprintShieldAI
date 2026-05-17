export interface SprintHealth {
  score: number;
  status: 'excellent' | 'good' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
  lastUpdated: Date;
  breakdown: {
    velocity: number;
    quality: number;
    teamMorale: number;
    riskLevel: number;
  };
}

export interface RiskPrediction {
  id: string;
  type: 'scope_creep' | 'deadline_miss' | 'resource_shortage' | 'quality_issue';
  title: string;
  probability: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  trend: number;
  description: string;
  recommendations: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  capacity: number;
  assigned: number;
  completed: number;
  tasks: {
    type: 'development' | 'review' | 'testing' | 'meetings';
    hours: number;
    color: string;
  }[];
  overloaded: boolean;
}

export interface FailureProbability {
  day: number;
  probability: number;
  confidenceLow: number;
  confidenceHigh: number;
  actualEvents: {
    type: 'blocker' | 'delay' | 'scope_change';
    impact: number;
  }[];
}

export interface DependencyNode {
  id: string;
  type: 'task' | 'milestone' | 'blocker';
  title: string;
  status: 'todo' | 'in_progress' | 'blocked' | 'done';
  assignee: string;
  dependencies: string[];
  criticalPath: boolean;
  position: { x: number; y: number };
}

export interface AIRecommendation {
  id: string;
  priority: 'high' | 'medium' | 'low';
  category: 'resource' | 'timeline' | 'scope' | 'quality';
  title: string;
  description: string;
  impact: string;
  confidence: number;
  actions: {
    label: string;
    type: 'apply' | 'dismiss' | 'details';
  }[];
  timestamp: Date;
}

export interface Activity {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  action: 'task_completed' | 'blocker_added' | 'comment_added' | 'status_changed';
  target: string;
  timestamp: Date;
  metadata: Record<string, any>;
}

export interface KanbanColumn {
  id: string;
  title: string;
  cards: KanbanCard[];
  limit?: number;
}

export interface KanbanCard {
  id: string;
  title: string;
  description: string;
  assignee: string;
  priority: 'low' | 'medium' | 'high';
  storyPoints: number;
  tags: string[];
  dueDate: Date;
  status: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: Date;
  type: 'text' | 'action' | 'suggestion';
  actions?: {
    label: string;
    handler: () => void;
  }[];
}

export interface SimulationParams {
  teamSize: number;
  sprintDuration: number;
  scopeComplexity: 'low' | 'medium' | 'high';
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
}

export interface SimulationResult {
  successProbability: number;
  estimatedVelocity: number;
  recommendedActions: string[];
  risks: RiskPrediction[];
}

export interface UploadedDataset {
  id: string;
  name: string;
  type: 'sprint' | 'team' | 'tasks' | 'risks' | 'custom';
  uploadedAt: Date;
  uploadedBy: string;
  fileSize: number;
  recordCount: number;
  status: 'processing' | 'ready' | 'error';
  schema?: {
    fields: {
      name: string;
      type: string;
      required: boolean;
    }[];
  };
  preview?: any[];
}

export interface AIEngineConfig {
  useCustomData: boolean;
  datasetIds: string[];
  analysisDepth: 'basic' | 'advanced' | 'deep';
  confidenceThreshold: number;
  enablePredictions: boolean;
}

export interface DataUploadResponse {
  success: boolean;
  datasetId?: string;
  message: string;
  errors?: string[];
}

export interface RecommendationDetails {
  id: string;
  recommendation: AIRecommendation;
  analysis: {
    dataPoints: number;
    historicalAccuracy: number;
    similarCases: number;
  };
  suggestedActions: {
    id: string;
    title: string;
    description: string;
    effort: 'low' | 'medium' | 'high';
    impact: 'low' | 'medium' | 'high';
    estimatedTime: string;
  }[];
  risks: {
    title: string;
    probability: number;
    mitigation: string;
  }[];
  expectedOutcome: {
    metric: string;
    before: number;
    after: number;
    improvement: number;
  }[];
}

// Gamification Types
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'sprint' | 'team' | 'quality' | 'velocity' | 'collaboration';
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  points: number;
  unlockedAt?: Date;
  progress?: number;
  maxProgress?: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface UserGamification {
  userId: string;
  level: number;
  totalPoints: number;
  currentStreak: number;
  longestStreak: number;
  achievements: Achievement[];
  badges: Badge[];
  rank: number;
  nextLevelPoints: number;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  color: string;
  earnedAt: Date;
  description: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  avatar: string;
  points: number;
  level: number;
  achievements: number;
  sprintsCompleted: number;
  trend: 'up' | 'down' | 'stable';
  rankChange: number;
}

export interface SprintStreak {
  currentStreak: number;
  longestStreak: number;
  lastSprintDate: Date;
  streakBonus: number;
  milestones: {
    streak: number;
    reward: string;
    unlocked: boolean;
  }[];
}

export interface PerformanceReward {
  id: string;
  type: 'points' | 'badge' | 'achievement' | 'bonus';
  title: string;
  description: string;
  value: number;
  earnedAt: Date;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

// Advanced AI Types
export interface AIModel {
  id: string;
  name: string;
  type: 'prediction' | 'classification' | 'nlp' | 'recommendation';
  version: string;
  accuracy: number;
  lastTrained: Date;
  status: 'active' | 'training' | 'inactive';
  metrics: {
    precision: number;
    recall: number;
    f1Score: number;
  };
}

export interface PredictiveAnalytics {
  sprintSuccessProbability: number;
  velocityForecast: {
    week: number;
    predicted: number;
    confidence: number;
  }[];
  riskTrends: {
    date: Date;
    riskScore: number;
    factors: string[];
  }[];
  teamPerformanceTrend: {
    metric: string;
    current: number;
    predicted: number;
    trend: 'improving' | 'declining' | 'stable';
  }[];
}

export interface NLPAnalysis {
  sentiment: 'positive' | 'neutral' | 'negative';
  sentimentScore: number;
  keyPhrases: string[];
  entities: {
    type: 'person' | 'task' | 'date' | 'metric';
    text: string;
    confidence: number;
  }[];
  intent: string;
  confidence: number;
}

export interface ChatbotContext {
  conversationId: string;
  userId: string;
  history: ChatMessage[];
  currentTopic?: string;
  userPreferences: {
    detailLevel: 'brief' | 'detailed' | 'technical';
    language: string;
  };
}

export interface AITrainingData {
  id: string;
  type: 'sprint_history' | 'team_performance' | 'risk_patterns' | 'user_feedback';
  dataPoints: number;
  quality: number;
  lastUpdated: Date;
  features: string[];
}

export interface CustomAIModel {
  id: string;
  name: string;
  description: string;
  trainingData: AITrainingData[];
  hyperparameters: Record<string, any>;
  performance: {
    trainingAccuracy: number;
    validationAccuracy: number;
    testAccuracy: number;
  };
  status: 'draft' | 'training' | 'ready' | 'deployed';
  createdAt: Date;
  trainedAt?: Date;
}

export interface AIInsight {
  id: string;
  type: 'pattern' | 'anomaly' | 'prediction' | 'recommendation';
  title: string;
  description: string;
  confidence: number;
  impact: 'low' | 'medium' | 'high' | 'critical';
  dataSource: string[];
  visualizations?: {
    type: 'chart' | 'graph' | 'heatmap';
    data: any;
  }[];
  actionable: boolean;
  suggestedActions?: string[];
}

export interface MLPrediction {
  id: string;
  modelId: string;
  predictionType: 'sprint_success' | 'velocity' | 'risk' | 'burnout';
  result: any;
  confidence: number;
  factors: {
    name: string;
    importance: number;
    value: any;
  }[];
  timestamp: Date;
  accuracy?: number;
}

// Made with Bob
