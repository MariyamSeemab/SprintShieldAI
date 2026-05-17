# 🛡️ SprintShield AI

> A modern, futuristic AI-powered sprint management dashboard with premium SaaS aesthetics

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14+-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

### 🎯 Core Dashboard Components
- **Sprint Health Score** - Animated circular progress with real-time metrics
- **AI Risk Predictions** - Smart cards showing potential sprint risks
- **Team Workload Visualization** - Interactive charts showing capacity vs. assigned work
- **Sprint Failure Probability** - Predictive analytics with confidence bands
- **Dependency Heatmap** - Visual task dependency mapping with React Flow
- **AI Recommendations** - Intelligent suggestions for sprint optimization
- **What If Simulator** - Interactive scenario planning tool
- **Real-time Activity Feed** - Live updates of team activities
- **Kanban Board** - Beautiful drag-and-drop task management
- **AI Scrum Master Chatbot** - Conversational AI assistant

### 🎨 Design Features
- **Dark Mode** - Premium dark theme with neon accents
- **Glassmorphism UI** - Modern frosted glass effects
- **Neon Gradients** - Eye-catching blue/purple/cyan color schemes
- **Smooth Animations** - Framer Motion powered interactions
- **Responsive Design** - Works seamlessly on all devices
- **Accessibility** - WCAG AA compliant

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/sprintshield-ai.git
cd sprintshield-ai

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## 📚 Documentation

- **[Architecture Guide](ARCHITECTURE.md)** - System architecture and design decisions
- **[Component Specifications](COMPONENT_SPECS.md)** - Detailed component documentation
- **[Implementation Guide](IMPLEMENTATION_GUIDE.md)** - Step-by-step implementation instructions
- **[Design Mockup](DESIGN_MOCKUP.md)** - Visual design reference

## 🛠️ Tech Stack

### Frontend Framework
- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type-safe development
- **React 18+** - Latest React features

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **ShadCN UI** - High-quality component library
- **Framer Motion** - Production-ready animation library

### Data Visualization
- **Recharts** - Composable charting library
- **React Flow** - Node-based UI for dependency mapping

### State Management
- **React Context** - Global state management
- **Zustand** - Lightweight state management (optional)

## 📁 Project Structure

```
sprintshield-ai/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Main dashboard
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── ui/                # ShadCN UI components
│   │   ├── layout/            # Layout components
│   │   ├── dashboard/         # Dashboard widgets
│   │   ├── ai/                # AI chatbot components
│   │   └── shared/            # Shared components
│   ├── lib/                   # Utility functions
│   ├── hooks/                 # Custom React hooks
│   ├── types/                 # TypeScript types
│   └── styles/                # Additional styles
├── public/                    # Static assets
└── docs/                      # Documentation
```

## 🎨 Design System

### Color Palette
- **Primary**: Cyan (#00d4ff) to Purple (#b24bf3) gradient
- **Secondary**: Pink (#f093fb) to Red (#f5576c) gradient
- **Accent**: Blue (#4facfe) to Cyan (#00f2fe) gradient
- **Success**: Green (#43e97b) to Teal (#38f9d7) gradient
- **Warning**: Pink (#fa709a) to Yellow (#fee140) gradient
- **Danger**: Red (#ff6b6b) to Pink (#ee5a6f) gradient

### Typography
- **Headings**: Inter (Bold, 600-800 weight)
- **Body**: Inter (Regular, 400-500 weight)
- **Monospace**: JetBrains Mono

### Spacing Scale
- xs: 4px | sm: 8px | md: 16px | lg: 24px | xl: 32px | 2xl: 48px

## 🎭 Key Features Implementation

### Glassmorphism Effect
```css
.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}
```

### Neon Glow Effect
```css
.neon-glow {
  box-shadow: 
    0 0 10px rgba(0, 212, 255, 0.5),
    0 0 20px rgba(0, 212, 255, 0.3),
    0 0 30px rgba(0, 212, 255, 0.1);
}
```

### Smooth Animations
```tsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  {/* Your content */}
</motion.div>
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: 1024px - 1536px
- **Large Desktop**: > 1536px

## ♿ Accessibility

- ARIA labels on all interactive elements
- Keyboard navigation support
- Focus indicators
- Screen reader announcements
- Color contrast compliance (WCAG AA)
- Reduced motion support

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Docker
```bash
# Build image
docker build -t sprintshield-ai .

# Run container
docker run -p 3000:3000 sprintshield-ai
```

## 📈 Performance

- **Lighthouse Score**: 90+
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Animation Frame Rate**: 60fps

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from Linear, Vercel, Notion, GitHub Projects, and Stripe
- Icons from [Lucide Icons](https://lucide.dev/)
- UI components from [ShadCN UI](https://ui.shadcn.com/)

## 📧 Contact

- **Project Link**: [https://github.com/yourusername/sprintshield-ai](https://github.com/yourusername/sprintshield-ai)
- **Documentation**: [https://sprintshield-ai.vercel.app/docs](https://sprintshield-ai.vercel.app/docs)

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS