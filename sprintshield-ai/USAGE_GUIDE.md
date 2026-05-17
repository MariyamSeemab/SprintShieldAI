# SprintShield AI - Usage Guide

## 🚀 Getting Started

### Running the Application

1. **Start the development server:**
   ```bash
   cd sprintshield-ai
   npm run dev
   ```

2. **Open your browser:**
   - Landing Page: http://localhost:3000
   - Dashboard: http://localhost:3000/dashboard

## 📱 Features & Functionality

### Landing Page (/)

The landing page showcases SprintShield AI's capabilities with:

- **Hero Section**: Eye-catching introduction with animated gradients
- **Statistics**: Real-time animated numbers showing platform metrics
- **Feature Cards**: 4 key features with hover animations
- **CTA Buttons**: 
  - **"Get Started Free"** → Navigates to dashboard
  - **"Watch Demo"** → Shows demo notification
  - **"Start Your Free Trial"** → Navigates to dashboard

### Dashboard (/dashboard)

The main application dashboard with full backend integration:

#### 1. Sprint Health Score
- **Circular Progress Indicator**: Shows overall sprint health (0-100)
- **Status Badge**: Excellent/Good/Warning/Critical
- **Breakdown Metrics**:
  - Velocity: Team's work completion rate
  - Quality: Code quality and bug metrics
  - Team Morale: Team satisfaction level
  - Risk Level: Current risk exposure

#### 2. Risk Predictions
- **4 Risk Cards**: Real-time risk analysis
  - Scope Creep Risk
  - Deadline Risk
  - Resource Shortage
  - Quality Concerns
- **Color-coded Severity**: Low (green) → Critical (red)
- **Probability Percentages**: AI-calculated risk likelihood
- **Trend Indicators**: Shows if risk is increasing/decreasing

#### 3. Team Workload
- **Team Member Cards**: Shows each team member's status
- **Capacity Tracking**:
  - Total capacity (hours)
  - Assigned work (hours)
  - Completed work (hours)
- **Overload Detection**: Red border for overloaded members
- **Visual Progress Bars**: Color-coded utilization
- **Task Breakdown**: Development, Review, Testing, Meetings

#### 4. AI Recommendations
- **Priority-based Sorting**: High → Medium → Low
- **Category Tags**: Resource, Timeline, Scope, Quality
- **Confidence Scores**: AI prediction confidence (%)
- **Impact Analysis**: Expected improvement metrics
- **Action Buttons**:
  - **Apply**: Implements the recommendation
  - **View Details**: Shows more information
  - **Dismiss**: Removes the recommendation

#### 5. Refresh Button
- **Manual Data Refresh**: Updates all dashboard data
- **Loading Animation**: Spinning icon during refresh
- **Real-time Updates**: Fetches latest data from APIs

## 🔌 API Endpoints

### GET /api/sprint-health
Returns current sprint health metrics.

**Response:**
```json
{
  "success": true,
  "data": {
    "score": 87,
    "status": "excellent",
    "trend": "up",
    "breakdown": {
      "velocity": 92,
      "quality": 88,
      "teamMorale": 85,
      "riskLevel": 15
    }
  }
}
```

### GET /api/risk-predictions
Returns AI-predicted risks for the current sprint.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "type": "scope_creep",
      "title": "Scope Creep Risk",
      "probability": 34,
      "severity": "medium",
      "trend": -5,
      "description": "Unplanned features being added mid-sprint"
    }
  ]
}
```

### GET /api/team-workload
Returns team member workload and capacity data.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Sarah Chen",
      "capacity": 40,
      "assigned": 38,
      "completed": 28,
      "overloaded": false
    }
  ]
}
```

### GET /api/ai-recommendations
Returns AI-generated recommendations for sprint improvement.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "priority": "high",
      "category": "resource",
      "title": "Redistribute Marcus Johnson's Workload",
      "confidence": 89,
      "impact": "Reduces burnout risk by 35%"
    }
  ]
}
```

### POST /api/ai-recommendations
Apply or dismiss a recommendation.

**Request Body:**
```json
{
  "recommendationId": "1",
  "action": "apply" // or "dismiss"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Recommendation applied successfully",
  "data": {
    "applied": true,
    "changes": "Workload redistributed"
  }
}
```

## 🎨 UI Features

### Animations
- **Framer Motion**: Smooth page transitions and element animations
- **Hover Effects**: Cards elevate and scale on hover
- **Loading States**: Shimmer effects during data fetching
- **Number Animations**: Smooth counting animations for metrics

### Glassmorphism Design
- **Frosted Glass Cards**: Backdrop blur with transparency
- **Gradient Borders**: Animated gradient borders
- **Neon Glows**: Subtle glow effects on interactive elements
- **Dark Theme**: Premium dark mode aesthetic

### Responsive Design
- **Mobile-First**: Optimized for all screen sizes
- **Breakpoints**:
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px
- **Touch-Optimized**: Large tap targets for mobile

## 🧪 Testing the Application

### Manual Testing Checklist

1. **Landing Page**:
   - [ ] Click "Get Started Free" → Should navigate to /dashboard
   - [ ] Click "Watch Demo" → Should show alert
   - [ ] Click "Start Your Free Trial" → Should navigate to /dashboard
   - [ ] Verify all animations are smooth
   - [ ] Check responsive design on mobile

2. **Dashboard**:
   - [ ] Verify all data loads correctly
   - [ ] Check loading shimmer appears initially
   - [ ] Click "Refresh" button → Data should reload
   - [ ] Click "Apply" on recommendation → Should show success message
   - [ ] Click "Dismiss" on recommendation → Should remove it
   - [ ] Verify all numbers animate smoothly
   - [ ] Check overloaded team members have red borders
   - [ ] Verify risk cards show correct severity colors

3. **API Testing**:
   ```powershell
   # Test Sprint Health
   Invoke-WebRequest -Uri http://localhost:3000/api/sprint-health
   
   # Test Risk Predictions
   Invoke-WebRequest -Uri http://localhost:3000/api/risk-predictions
   
   # Test Team Workload
   Invoke-WebRequest -Uri http://localhost:3000/api/team-workload
   
   # Test AI Recommendations
   Invoke-WebRequest -Uri http://localhost:3000/api/ai-recommendations
   ```

## 🎯 Key Interactions

### Button Actions

1. **Get Started Free / Start Your Free Trial**
   - Action: Navigate to dashboard
   - Location: Landing page
   - Effect: Smooth page transition to /dashboard

2. **Watch Demo**
   - Action: Show demo notification
   - Location: Landing page
   - Effect: Alert with demo information

3. **Refresh Dashboard**
   - Action: Reload all dashboard data
   - Location: Dashboard header
   - Effect: Fetches fresh data from all APIs

4. **Apply Recommendation**
   - Action: Implement AI recommendation
   - Location: AI Recommendations section
   - Effect: Shows success message, refreshes data

5. **Dismiss Recommendation**
   - Action: Remove recommendation from list
   - Location: AI Recommendations section
   - Effect: Removes card from view

6. **View Details**
   - Action: Show more information (placeholder)
   - Location: AI Recommendations section
   - Effect: Currently shows alert (to be implemented)

## 🔮 Future Enhancements

- Real-time WebSocket updates
- Advanced filtering and sorting
- Export reports to PDF
- Integration with Jira/GitHub
- Custom alert thresholds
- Team collaboration features
- Historical data analytics
- Mobile app version

## 📊 Data Flow

```
User Action → Frontend Component → API Route → Mock Data → Response → UI Update
```

1. User clicks button or page loads
2. React component makes fetch request
3. Next.js API route processes request
4. Mock data is retrieved/modified
5. JSON response sent back
6. Component state updates
7. UI re-renders with new data

## 🎨 Design Principles

- **Futuristic Aesthetic**: Neon colors, gradients, glassmorphism
- **Data-Dense**: Maximum information, minimal clutter
- **Interactive**: Hover effects, animations, smooth transitions
- **Accessible**: WCAG compliant, keyboard navigation
- **Performance**: Optimized loading, lazy loading, code splitting

## 🛠️ Troubleshooting

### Common Issues

1. **Buttons not working**
   - Check browser console for errors
   - Verify Next.js dev server is running
   - Clear browser cache and reload

2. **API errors**
   - Ensure dev server is running on port 3000
   - Check terminal for error messages
   - Verify API routes exist in src/app/api/

3. **Styling issues**
   - Run `npm install` to ensure all dependencies
   - Check Tailwind CSS is configured correctly
   - Verify globals.css is imported

4. **Performance issues**
   - Reduce animation complexity
   - Enable production build: `npm run build && npm start`
   - Check browser DevTools Performance tab

## 📝 Notes

- All data is currently mocked for demonstration
- API delays are simulated (300-700ms) for realistic feel
- Recommendations are pre-generated, not real AI
- Production version would connect to real backend services

---

**Made with ❤️ by Bob - Your AI Development Assistant**