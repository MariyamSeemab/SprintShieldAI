import { 
  SprintHealth, 
  RiskPrediction, 
  TeamMember, 
  FailureProbability,
  DependencyNode,
  AIRecommendation,
  Activity,
  KanbanColumn
} from '@/types';

// Sprint Health Data
export const mockSprintHealth: SprintHealth = {
  score: 87,
  status: 'excellent',
  trend: 'up',
  lastUpdated: new Date(),
  breakdown: {
    velocity: 92,
    quality: 88,
    teamMorale: 85,
    riskLevel: 15,
  },
};

// Risk Predictions
export const mockRiskPredictions: RiskPrediction[] = [
  {
    id: '1',
    type: 'scope_creep',
    title: 'Scope Creep Risk',
    probability: 34,
    severity: 'medium',
    trend: -5,
    description: 'Unplanned features being added mid-sprint',
    recommendations: [
      'Lock sprint scope immediately',
      'Schedule backlog refinement',
      'Communicate with stakeholders',
    ],
  },
  {
    id: '2',
    type: 'deadline_miss',
    title: 'Deadline Risk',
    probability: 18,
    severity: 'low',
    trend: -2,
    description: 'Current velocity suggests on-time delivery',
    recommendations: [
      'Maintain current pace',
      'Monitor daily progress',
    ],
  },
  {
    id: '3',
    type: 'resource_shortage',
    title: 'Resource Shortage',
    probability: 45,
    severity: 'high',
    trend: 8,
    description: '2 team members overloaded, 1 on leave next week',
    recommendations: [
      'Redistribute workload immediately',
      'Consider bringing in additional resources',
      'Prioritize critical tasks',
    ],
  },
  {
    id: '4',
    type: 'quality_issue',
    title: 'Quality Concerns',
    probability: 22,
    severity: 'medium',
    trend: 3,
    description: 'Increasing bug count in recent commits',
    recommendations: [
      'Increase code review rigor',
      'Add automated testing',
      'Schedule technical debt sprint',
    ],
  },
];

// Team Workload
export const mockTeamWorkload: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatar: 'SC',
    capacity: 40,
    assigned: 38,
    completed: 28,
    tasks: [
      { type: 'development', hours: 24, color: '#667eea' },
      { type: 'review', hours: 8, color: '#764ba2' },
      { type: 'meetings', hours: 6, color: '#f093fb' },
    ],
    overloaded: false,
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    avatar: 'MJ',
    capacity: 40,
    assigned: 48,
    completed: 32,
    tasks: [
      { type: 'development', hours: 32, color: '#667eea' },
      { type: 'testing', hours: 10, color: '#43e97b' },
      { type: 'meetings', hours: 6, color: '#f093fb' },
    ],
    overloaded: true,
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    avatar: 'ER',
    capacity: 40,
    assigned: 35,
    completed: 30,
    tasks: [
      { type: 'development', hours: 20, color: '#667eea' },
      { type: 'review', hours: 10, color: '#764ba2' },
      { type: 'meetings', hours: 5, color: '#f093fb' },
    ],
    overloaded: false,
  },
  {
    id: '4',
    name: 'David Kim',
    avatar: 'DK',
    capacity: 40,
    assigned: 45,
    completed: 25,
    tasks: [
      { type: 'development', hours: 28, color: '#667eea' },
      { type: 'testing', hours: 12, color: '#43e97b' },
      { type: 'meetings', hours: 5, color: '#f093fb' },
    ],
    overloaded: true,
  },
  {
    id: '5',
    name: 'Aisha Patel',
    avatar: 'AP',
    capacity: 40,
    assigned: 32,
    completed: 28,
    tasks: [
      { type: 'development', hours: 18, color: '#667eea' },
      { type: 'review', hours: 8, color: '#764ba2' },
      { type: 'meetings', hours: 6, color: '#f093fb' },
    ],
    overloaded: false,
  },
];

// Failure Probability Timeline
export const mockFailureProbability: FailureProbability[] = [
  { day: 1, probability: 12, confidenceLow: 8, confidenceHigh: 16, actualEvents: [] },
  { day: 2, probability: 15, confidenceLow: 10, confidenceHigh: 20, actualEvents: [] },
  { day: 3, probability: 18, confidenceLow: 12, confidenceHigh: 24, actualEvents: [{ type: 'blocker', impact: 5 }] },
  { day: 4, probability: 22, confidenceLow: 15, confidenceHigh: 29, actualEvents: [] },
  { day: 5, probability: 28, confidenceLow: 20, confidenceHigh: 36, actualEvents: [{ type: 'delay', impact: 8 }] },
  { day: 6, probability: 25, confidenceLow: 18, confidenceHigh: 32, actualEvents: [] },
  { day: 7, probability: 20, confidenceLow: 14, confidenceHigh: 26, actualEvents: [] },
  { day: 8, probability: 18, confidenceLow: 12, confidenceHigh: 24, actualEvents: [] },
  { day: 9, probability: 15, confidenceLow: 10, confidenceHigh: 20, actualEvents: [] },
  { day: 10, probability: 12, confidenceLow: 8, confidenceHigh: 16, actualEvents: [] },
];

// Dependency Nodes
export const mockDependencies: DependencyNode[] = [
  {
    id: '1',
    type: 'task',
    title: 'API Design',
    status: 'done',
    assignee: 'Sarah',
    dependencies: [],
    criticalPath: true,
    position: { x: 100, y: 100 },
  },
  {
    id: '2',
    type: 'task',
    title: 'Database Schema',
    status: 'done',
    assignee: 'Marcus',
    dependencies: ['1'],
    criticalPath: true,
    position: { x: 300, y: 100 },
  },
  {
    id: '3',
    type: 'task',
    title: 'Backend Implementation',
    status: 'in_progress',
    assignee: 'David',
    dependencies: ['2'],
    criticalPath: true,
    position: { x: 500, y: 100 },
  },
  {
    id: '4',
    type: 'task',
    title: 'Frontend Components',
    status: 'in_progress',
    assignee: 'Emily',
    dependencies: ['1'],
    criticalPath: false,
    position: { x: 300, y: 250 },
  },
  {
    id: '5',
    type: 'task',
    title: 'Integration Testing',
    status: 'blocked',
    assignee: 'Aisha',
    dependencies: ['3', '4'],
    criticalPath: true,
    position: { x: 700, y: 175 },
  },
  {
    id: '6',
    type: 'milestone',
    title: 'MVP Release',
    status: 'todo',
    assignee: 'Team',
    dependencies: ['5'],
    criticalPath: true,
    position: { x: 900, y: 175 },
  },
];

// AI Recommendations
export const mockRecommendations: AIRecommendation[] = [
  {
    id: '1',
    priority: 'high',
    category: 'resource',
    title: 'Redistribute Marcus Johnson\'s Workload',
    description: 'Marcus is 20% over capacity. Recommend moving 2 tasks to Sarah or Aisha.',
    impact: 'Reduces burnout risk by 35% and improves sprint completion probability by 12%',
    confidence: 89,
    actions: [
      { label: 'Auto-Redistribute', type: 'apply' },
      { label: 'View Details', type: 'details' },
      { label: 'Dismiss', type: 'dismiss' },
    ],
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    id: '2',
    priority: 'high',
    category: 'timeline',
    title: 'Unblock Integration Testing',
    description: 'Task "Integration Testing" is blocked. Backend implementation is at risk of delay.',
    impact: 'Unblocking now prevents 2-day sprint delay',
    confidence: 92,
    actions: [
      { label: 'Schedule Sync', type: 'apply' },
      { label: 'View Blockers', type: 'details' },
      { label: 'Dismiss', type: 'dismiss' },
    ],
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: '3',
    priority: 'medium',
    category: 'scope',
    title: 'Lock Sprint Scope',
    description: '3 new feature requests added this week. Recommend deferring to next sprint.',
    impact: 'Prevents scope creep and maintains 87% sprint health score',
    confidence: 78,
    actions: [
      { label: 'Lock Scope', type: 'apply' },
      { label: 'Review Requests', type: 'details' },
      { label: 'Dismiss', type: 'dismiss' },
    ],
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
  },
  {
    id: '4',
    priority: 'low',
    category: 'quality',
    title: 'Schedule Code Review Session',
    description: 'Bug count increased 15% this week. Team code review recommended.',
    impact: 'Improves code quality score by 8-12%',
    confidence: 71,
    actions: [
      { label: 'Schedule Review', type: 'apply' },
      { label: 'View Metrics', type: 'details' },
      { label: 'Dismiss', type: 'dismiss' },
    ],
    timestamp: new Date(Date.now() - 1000 * 60 * 90),
  },
];

// Activity Feed
export const mockActivities: Activity[] = [
  {
    id: '1',
    user: { name: 'Sarah Chen', avatar: 'SC' },
    action: 'task_completed',
    target: 'API Design Documentation',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    metadata: { taskId: 'TASK-123', points: 5 },
  },
  {
    id: '2',
    user: { name: 'Marcus Johnson', avatar: 'MJ' },
    action: 'blocker_added',
    target: 'Database Migration',
    timestamp: new Date(Date.now() - 1000 * 60 * 12),
    metadata: { severity: 'high', reason: 'Schema conflicts' },
  },
  {
    id: '3',
    user: { name: 'Emily Rodriguez', avatar: 'ER' },
    action: 'comment_added',
    target: 'Frontend Components PR',
    timestamp: new Date(Date.now() - 1000 * 60 * 18),
    metadata: { prNumber: 456 },
  },
  {
    id: '4',
    user: { name: 'David Kim', avatar: 'DK' },
    action: 'status_changed',
    target: 'Backend Implementation',
    timestamp: new Date(Date.now() - 1000 * 60 * 25),
    metadata: { from: 'todo', to: 'in_progress' },
  },
  {
    id: '5',
    user: { name: 'Aisha Patel', avatar: 'AP' },
    action: 'task_completed',
    target: 'Unit Tests for Auth Module',
    timestamp: new Date(Date.now() - 1000 * 60 * 35),
    metadata: { taskId: 'TASK-789', points: 3 },
  },
];

// Kanban Board
export const mockKanbanColumns: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'To Do',
    limit: 10,
    cards: [
      {
        id: 'card-1',
        title: 'Implement OAuth Integration',
        description: 'Add Google and GitHub OAuth providers',
        assignee: 'Sarah Chen',
        priority: 'high',
        storyPoints: 8,
        tags: ['backend', 'security'],
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3),
        status: 'todo',
      },
      {
        id: 'card-2',
        title: 'Design Settings Page',
        description: 'Create mockups for user settings',
        assignee: 'Emily Rodriguez',
        priority: 'medium',
        storyPoints: 5,
        tags: ['frontend', 'design'],
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5),
        status: 'todo',
      },
    ],
  },
  {
    id: 'in_progress',
    title: 'In Progress',
    limit: 5,
    cards: [
      {
        id: 'card-3',
        title: 'Backend API Implementation',
        description: 'Build REST endpoints for sprint data',
        assignee: 'David Kim',
        priority: 'high',
        storyPoints: 13,
        tags: ['backend', 'api'],
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2),
        status: 'in_progress',
      },
      {
        id: 'card-4',
        title: 'Dashboard Components',
        description: 'Create reusable chart components',
        assignee: 'Emily Rodriguez',
        priority: 'high',
        storyPoints: 8,
        tags: ['frontend', 'components'],
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2),
        status: 'in_progress',
      },
    ],
  },
  {
    id: 'review',
    title: 'In Review',
    limit: 3,
    cards: [
      {
        id: 'card-5',
        title: 'Database Schema Updates',
        description: 'Add new tables for analytics',
        assignee: 'Marcus Johnson',
        priority: 'medium',
        storyPoints: 5,
        tags: ['database', 'backend'],
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24),
        status: 'review',
      },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    cards: [
      {
        id: 'card-6',
        title: 'API Design Documentation',
        description: 'Complete API specification',
        assignee: 'Sarah Chen',
        priority: 'high',
        storyPoints: 5,
        tags: ['documentation', 'api'],
        dueDate: new Date(Date.now() - 1000 * 60 * 60 * 24),
        status: 'done',
      },
      {
        id: 'card-7',
        title: 'Authentication Module',
        description: 'JWT-based auth system',
        assignee: 'Aisha Patel',
        priority: 'high',
        storyPoints: 8,
        tags: ['backend', 'security'],
        dueDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
        status: 'done',
      },
    ],
  },
];

// AI Chat Responses (for chatbot)
export const mockAIChatResponses = {
  greeting: "Hello! I'm your AI Scrum Master. I can help you with sprint planning, risk analysis, workload management, and more. What would you like to know?",
  sprintHealth: "Your current sprint health score is 87/100 (Excellent). This is based on velocity (92%), quality (88%), team morale (85%), and risk level (15%). The trend is positive with a 5-point increase from last week.",
  risks: "I've identified 4 key risks: Resource Shortage (45% probability - HIGH), Scope Creep (34% - MEDIUM), Quality Concerns (22% - MEDIUM), and Deadline Risk (18% - LOW). Would you like detailed recommendations for any of these?",
  workload: "2 team members are currently overloaded: Marcus Johnson (120% capacity) and David Kim (112% capacity). I recommend redistributing 2-3 tasks to Sarah Chen or Aisha Patel who have available capacity.",
  recommendations: "I have 4 active recommendations: 1) Redistribute Marcus's workload (HIGH priority), 2) Unblock Integration Testing (HIGH), 3) Lock sprint scope (MEDIUM), 4) Schedule code review (LOW). Would you like me to auto-apply any of these?",
};

// Made with Bob
