# SprintShield AI - Component Specifications

## 🎨 Visual Design Guidelines

### Glassmorphism Implementation

All cards and panels should use the glassmorphism effect:

```tsx
// Base glass card styling
className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
```

### Neon Accent Colors

```tsx
// Blue accent
className="text-cyan-400 shadow-[0_0_15px_rgba(0,212,255,0.5)]"

// Purple accent  
className="text-purple-400 shadow-[0_0_15px_rgba(178,75,243,0.5)]"

// Cyan accent
className="text-cyan-300 shadow-[0_0_15px_rgba(0,255,245,0.5)]"
```

---

## 📊 Dashboard Components

### 1. Sprint Health Score

**Location**: Top-left hero section  
**Size**: Large (300x300px minimum)

**Visual Design**:
- Circular progress ring with gradient stroke
- Large percentage number in center
- Status text below ("Excellent", "Good", "At Risk")
- Pulsing glow effect on the ring
- Animated counter on load

**Data Structure**:
```typescript
interface SprintHealth {
  score: number; // 0-100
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
```

**Interactions**:
- Hover: Show breakdown tooltip
- Click: Expand detailed view modal

**Animation**:
```tsx
// Arc drawing animation
initial={{ pathLength: 0 }}
animate={{ pathLength: score / 100 }}
transition={{ duration: 2, ease: "easeOut" }}
```

---

### 2. AI Risk Prediction Cards

**Location**: Below health score  
**Layout**: Grid of 3-4 cards

**Card Design**:
- Icon (⚠️ 🔥 ⏰ 👥)
- Risk title
- Percentage/probability
- Trend indicator
- Severity color coding

**Data Structure**:
```typescript
interface RiskPrediction {
  id: string;
  type: 'scope_creep' | 'deadline_miss' | 'resource_shortage' | 'quality_issue';
  title: string;
  probability: number; // 0-100
  severity: 'low' | 'medium' | 'high' | 'critical';
  trend: number; // -100 to +100
  description: string;
  recommendations: string[];
}
```

**Color Coding**:
- Low: Green gradient (#43e97b → #38f9d7)
- Medium: Yellow gradient (#fa709a → #fee140)
- High: Orange gradient (#ff9a56 → #ff6b6b)
- Critical: Red gradient (#ff6b6b → #ee5a6f)

**Hover Effect**:
```tsx
whileHover={{ 
  scale: 1.05, 
  y: -5,
  boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
}}
```

---

### 3. Team Workload Visualization

**Location**: Center-right section  
**Chart Type**: Stacked bar chart or area chart

**Visual Design**:
- Team member avatars on Y-axis
- Capacity bars (100% line)
- Assigned work overlay
- Color-coded by task type
- Overflow indicators (red glow)

**Data Structure**:
```typescript
interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  capacity: number; // hours per sprint
  assigned: number; // hours assigned
  completed: number; // hours completed
  tasks: {
    type: 'development' | 'review' | 'testing' | 'meetings';
    hours: number;
    color: string;
  }[];
  overloaded: boolean;
}
```

**Chart Configuration**:
```tsx
<BarChart data={teamData}>
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip content={<CustomTooltip />} />
  <Bar dataKey="capacity" fill="rgba(255,255,255,0.1)" />
  <Bar dataKey="assigned" fill="url(#gradient)" />
</BarChart>
```

---

### 4. Sprint Failure Probability Graph

**Location**: Center section  
**Chart Type**: Line chart with confidence bands

**Visual Design**:
- Time on X-axis (sprint days)
- Probability on Y-axis (0-100%)
- Main prediction line (gradient stroke)
- Confidence band (shaded area)
- Threshold markers (50%, 75%)
- Current day indicator

**Data Structure**:
```typescript
interface FailureProbability {
  day: number;
  probability: number;
  confidenceLow: number;
  confidenceHigh: number;
  actualEvents: {
    type: 'blocker' | 'delay' | 'scope_change';
    impact: number;
  }[];
}
```

**Interactive Features**:
- Hover: Show detailed breakdown
- Click point: View events on that day
- Zoom: Pinch or scroll to zoom
- Pan: Drag to move timeline

---

### 5. Dependency Heatmap

**Location**: Bottom-right section  
**Library**: React Flow

**Visual Design**:
- Nodes: Task cards with status colors
- Edges: Arrows with dependency type
- Critical path: Highlighted in red
- Blocked tasks: Pulsing red border
- Completed: Green checkmark overlay

**Node Types**:
```typescript
interface DependencyNode {
  id: string;
  type: 'task' | 'milestone' | 'blocker';
  title: string;
  status: 'todo' | 'in_progress' | 'blocked' | 'done';
  assignee: string;
  dependencies: string[]; // node IDs
  criticalPath: boolean;
  position: { x: number; y: number };
}
```

**Edge Styling**:
```tsx
// Normal dependency
stroke: "rgba(255,255,255,0.2)"

// Critical path
stroke: "#ff6b6b"
strokeWidth: 3
animated: true

// Blocked
stroke: "#ff006e"
strokeDasharray: "5,5"
```

---

### 6. AI Recommendation Panel

**Location**: Right sidebar  
**Layout**: Vertical scrollable list

**Card Design**:
- Priority badge (High/Medium/Low)
- Icon representing action type
- Recommendation title
- Brief description
- Action buttons (Apply, Dismiss, Details)
- Confidence score

**Data Structure**:
```typescript
interface AIRecommendation {
  id: string;
  priority: 'high' | 'medium' | 'low';
  category: 'resource' | 'timeline' | 'scope' | 'quality';
  title: string;
  description: string;
  impact: string;
  confidence: number; // 0-100
  actions: {
    label: string;
    type: 'apply' | 'dismiss' | 'details';
    handler: () => void;
  }[];
  timestamp: Date;
}
```

**Animation**:
```tsx
// Slide in from right
variants={{
  hidden: { x: 100, opacity: 0 },
  visible: { x: 0, opacity: 1 }
}}
```

---

### 7. What If Simulator

**Location**: Modal or expandable panel  
**Type**: Interactive control panel

**Controls**:
- Team size slider (5-20)
- Sprint duration slider (1-4 weeks)
- Scope complexity slider (Low/Med/High)
- Risk tolerance toggle
- Reset button

**Visual Design**:
- Glassmorphic panel
- Sliders with neon accents
- Real-time graph updates
- Before/after comparison
- Impact metrics

**Data Structure**:
```typescript
interface SimulationParams {
  teamSize: number;
  sprintDuration: number;
  scopeComplexity: 'low' | 'medium' | 'high';
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
}

interface SimulationResult {
  successProbability: number;
  estimatedVelocity: number;
  recommendedActions: string[];
  risks: RiskPrediction[];
}
```

---

### 8. Real-time Activity Feed

**Location**: Right sidebar or bottom panel  
**Type**: Scrollable timeline

**Item Design**:
- User avatar (circular)
- Action icon
- Action text
- Timestamp (relative)
- Hover: Show full details

**Data Structure**:
```typescript
interface Activity {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  action: 'task_completed' | 'blocker_added' | 'comment_added' | 'status_changed';
  target: string; // task/issue name
  timestamp: Date;
  metadata: Record<string, any>;
}
```

**Animation**:
```tsx
// New item slides in
<AnimatePresence>
  {activities.map(activity => (
    <motion.div
      key={activity.id}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
    />
  ))}
</AnimatePresence>
```

---

### 9. Kanban Board

**Location**: Full-width section or separate page  
**Columns**: To Do, In Progress, Review, Done

**Card Design**:
- Task title
- Assignee avatar
- Priority badge
- Story points
- Tags/labels
- Due date indicator

**Data Structure**:
```typescript
interface KanbanColumn {
  id: string;
  title: string;
  cards: KanbanCard[];
  limit?: number; // WIP limit
}

interface KanbanCard {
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
```

**Drag & Drop**:
```tsx
// Using react-beautiful-dnd or @dnd-kit
<DragDropContext onDragEnd={handleDragEnd}>
  <Droppable droppableId={column.id}>
    {(provided) => (
      <div ref={provided.innerRef} {...provided.droppableProps}>
        {cards.map((card, index) => (
          <Draggable key={card.id} draggableId={card.id} index={index}>
            {(provided) => (
              <div ref={provided.innerRef} {...provided.draggableProps}>
                <KanbanCard card={card} />
              </div>
            )}
          </Draggable>
        ))}
      </div>
    )}
  </Droppable>
</DragDropContext>
```

---

### 10. AI Scrum Master Chatbot

**Location**: Fixed bottom-right corner  
**Type**: Expandable popup dialog

**States**:
- Minimized: Floating button with notification badge
- Expanded: Chat interface (400x600px)

**Features**:
- Message history
- Typing indicator
- Quick action buttons
- Voice input (optional)
- Minimize/maximize
- Drag to reposition

**Data Structure**:
```typescript
interface ChatMessage {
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
```

**Visual Design**:
```tsx
// Minimized button
<motion.button
  className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500"
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
>
  <SparklesIcon />
</motion.button>

// Expanded chat
<motion.div
  initial={{ opacity: 0, scale: 0.8, y: 20 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  className="fixed bottom-6 right-6 w-96 h-[600px] glass-card"
>
  <ChatHeader />
  <ChatMessages />
  <ChatInput />
</motion.div>
```

---

## 🎭 Shared Animation Patterns

### Page Load Sequence
```tsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};
```

### Hover Elevation
```tsx
const hoverElevation = {
  whileHover: {
    y: -5,
    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
    transition: { duration: 0.2 }
  }
};
```

### Loading Shimmer
```tsx
<div className="animate-pulse bg-gradient-to-r from-transparent via-white/10 to-transparent" />
```

### Floating Animation
```tsx
const floating = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};
```

---

## 📱 Responsive Adaptations

### Mobile (< 640px)
- Single column layout
- Collapsible sections
- Bottom navigation
- Simplified charts
- Touch-optimized controls

### Tablet (640px - 1024px)
- Two column layout
- Sidebar overlay
- Compact charts
- Swipeable cards

### Desktop (> 1024px)
- Full multi-column layout
- Persistent sidebar
- Detailed charts
- Hover interactions

---

## ♿ Accessibility Checklist

- [ ] All interactive elements have ARIA labels
- [ ] Keyboard navigation works throughout
- [ ] Focus indicators are visible
- [ ] Color contrast meets WCAG AA
- [ ] Screen reader announcements for dynamic content
- [ ] Reduced motion support via `prefers-reduced-motion`
- [ ] Alt text for all images/icons
- [ ] Semantic HTML structure

---

This specification provides detailed guidance for implementing each component with consistent styling, interactions, and animations.