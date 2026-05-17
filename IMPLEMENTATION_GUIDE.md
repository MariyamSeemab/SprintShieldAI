# SprintShield AI - Implementation Guide

## 🚀 Quick Start Commands

### Step 1: Initialize Next.js Project
```bash
npx create-next-app@latest sprintshield-ai --typescript --tailwind --app --src-dir --import-alias "@/*"
cd sprintshield-ai
```

### Step 2: Install Core Dependencies
```bash
npm install framer-motion recharts reactflow lucide-react class-variance-authority clsx tailwind-merge
```

### Step 3: Install ShadCN UI
```bash
npx shadcn-ui@latest init
```

Configuration options:
- Style: Default
- Base color: Slate
- CSS variables: Yes

### Step 4: Add ShadCN Components
```bash
npx shadcn-ui@latest add button card badge dialog tooltip tabs slider progress avatar dropdown-menu
```

### Step 5: Install Additional Libraries
```bash
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
npm install date-fns zustand
npm install -D @types/node
```

---

## 📁 Project Structure Setup

Create the following directory structure:

```bash
mkdir -p src/components/{ui,layout,dashboard,ai,shared}
mkdir -p src/lib src/hooks src/styles src/types
mkdir -p public/{icons,images}
```

---

## 🎨 Theme Configuration

### 1. Update `tailwind.config.ts`

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        neon: {
          blue: "#00d4ff",
          purple: "#b24bf3",
          cyan: "#00fff5",
          pink: "#ff006e",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-primary": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "gradient-secondary": "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        "gradient-accent": "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        "gradient-success": "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        "gradient-warning": "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        "gradient-danger": "linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)",
      },
      animation: {
        "gradient-shift": "gradient-shift 8s ease infinite",
        "float": "float 3s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0, 212, 255, 0.5)" },
          "50%": { boxShadow: "0 0 40px rgba(0, 212, 255, 0.8)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
```

### 2. Update `src/app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 222 47% 4%;
    --foreground: 210 40% 98%;
    --card: 222 47% 6%;
    --card-foreground: 210 40% 98%;
    --popover: 222 47% 6%;
    --popover-foreground: 210 40% 98%;
    --primary: 217 91% 60%;
    --primary-foreground: 222 47% 11%;
    --secondary: 217 33% 17%;
    --secondary-foreground: 210 40% 98%;
    --muted: 223 47% 11%;
    --muted-foreground: 215 20% 65%;
    --accent: 217 33% 17%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 63% 31%;
    --destructive-foreground: 210 40% 98%;
    --border: 217 33% 17%;
    --input: 217 33% 17%;
    --ring: 224 71% 4%;
    --radius: 0.5rem;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
    font-feature-settings: "rlig" 1, "calt" 1;
  }
}

@layer utilities {
  .glass-card {
    @apply bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl;
  }
  
  .glass-panel {
    @apply bg-white/[0.03] backdrop-blur-lg border border-white/[0.08] rounded-xl;
  }
  
  .neon-glow-blue {
    box-shadow: 0 0 10px rgba(0, 212, 255, 0.5),
                0 0 20px rgba(0, 212, 255, 0.3),
                0 0 30px rgba(0, 212, 255, 0.1);
  }
  
  .neon-glow-purple {
    box-shadow: 0 0 10px rgba(178, 75, 243, 0.5),
                0 0 20px rgba(178, 75, 243, 0.3),
                0 0 30px rgba(178, 75, 243, 0.1);
  }
  
  .gradient-text {
    @apply bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400;
  }
  
  .gradient-border {
    position: relative;
  }
  
  .gradient-border::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(135deg, #667eea, #764ba2, #f093fb);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
  }
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 🧩 Core Utility Files

### 1. Create `src/lib/utils.ts`

```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

export function formatPercentage(num: number): string {
  return `${num.toFixed(1)}%`;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    excellent: 'from-green-400 to-emerald-400',
    good: 'from-blue-400 to-cyan-400',
    warning: 'from-yellow-400 to-orange-400',
    critical: 'from-red-400 to-pink-400',
  };
  return colors[status] || colors.good;
}

export function getRelativeTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return 'just now';
}
```

### 2. Create `src/lib/animations.ts`

```typescript
import { Variants } from "framer-motion";

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

export const slideInFromRight: Variants = {
  initial: { x: 100, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: 100, opacity: 0 },
};

export const slideInFromLeft: Variants = {
  initial: { x: -100, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -100, opacity: 0 },
};

export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const floatingAnimation = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const pulseGlow = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(0, 212, 255, 0.5)",
      "0 0 40px rgba(0, 212, 255, 0.8)",
      "0 0 20px rgba(0, 212, 255, 0.5)",
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const hoverScale = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
};

export const hoverElevate = {
  whileHover: {
    y: -5,
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
    transition: { duration: 0.2 },
  },
};
```

### 3. Create `src/types/index.ts`

```typescript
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
```

---

## 🎯 Implementation Order

### Phase 1: Foundation (Days 1-2)
1. ✅ Initialize project
2. ✅ Install dependencies
3. ✅ Configure Tailwind & theme
4. ✅ Set up folder structure
5. ✅ Create utility files

### Phase 2: Layout & Navigation (Day 3)
6. Create [`DashboardLayout.tsx`](src/components/layout/DashboardLayout.tsx)
7. Create [`Sidebar.tsx`](src/components/layout/Sidebar.tsx)
8. Create [`Header.tsx`](src/components/layout/Header.tsx)
9. Create [`MobileNav.tsx`](src/components/layout/MobileNav.tsx)

### Phase 3: Shared Components (Day 4)
10. Create [`GlassCard.tsx`](src/components/shared/GlassCard.tsx)
11. Create [`GradientBackground.tsx`](src/components/shared/GradientBackground.tsx)
12. Create [`LoadingShimmer.tsx`](src/components/shared/LoadingShimmer.tsx)
13. Create [`AnimatedNumber.tsx`](src/components/shared/AnimatedNumber.tsx)

### Phase 4: Dashboard Widgets (Days 5-7)
14. Create [`SprintHealthScore.tsx`](src/components/dashboard/SprintHealthScore.tsx)
15. Create [`RiskPredictionCards.tsx`](src/components/dashboard/RiskPredictionCards.tsx)
16. Create [`TeamWorkload.tsx`](src/components/dashboard/TeamWorkload.tsx)
17. Create [`FailureProbability.tsx`](src/components/dashboard/FailureProbability.tsx)
18. Create [`DependencyHeatmap.tsx`](src/components/dashboard/DependencyHeatmap.tsx)

### Phase 5: Advanced Features (Days 8-10)
19. Create [`AIRecommendations.tsx`](src/components/dashboard/AIRecommendations.tsx)
20. Create [`WhatIfSimulator.tsx`](src/components/dashboard/WhatIfSimulator.tsx)
21. Create [`ActivityFeed.tsx`](src/components/dashboard/ActivityFeed.tsx)
22. Create [`KanbanBoard.tsx`](src/components/dashboard/KanbanBoard.tsx)
23. Create [`ChatbotPopup.tsx`](src/components/ai/ChatbotPopup.tsx)

### Phase 6: Integration & Polish (Days 11-12)
24. Create mock data in [`mockData.ts`](src/lib/mockData.ts)
25. Integrate all components in main page
26. Add responsive breakpoints
27. Test animations and interactions
28. Accessibility audit
29. Performance optimization

---

## 🎨 Design Tokens Reference

### Spacing
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

### Border Radius
- sm: 8px
- md: 12px
- lg: 16px
- xl: 24px

### Font Sizes
- xs: 12px
- sm: 14px
- base: 16px
- lg: 18px
- xl: 20px
- 2xl: 24px
- 3xl: 30px
- 4xl: 36px

### Shadows
- sm: 0 2px 4px rgba(0,0,0,0.1)
- md: 0 4px 8px rgba(0,0,0,0.2)
- lg: 0 8px 16px rgba(0,0,0,0.3)
- xl: 0 20px 40px rgba(0,0,0,0.4)

---

## 🧪 Testing Checklist

- [ ] All components render without errors
- [ ] Animations are smooth (60fps)
- [ ] Responsive on mobile, tablet, desktop
- [ ] Dark mode works correctly
- [ ] Keyboard navigation functional
- [ ] Screen reader compatible
- [ ] No console errors or warnings
- [ ] Performance: Lighthouse score > 90
- [ ] Cross-browser compatibility

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [ShadCN UI](https://ui.shadcn.com/)
- [Recharts](https://recharts.org/)
- [React Flow](https://reactflow.dev/)

---

This guide provides a clear roadmap for implementing SprintShield AI from start to finish.