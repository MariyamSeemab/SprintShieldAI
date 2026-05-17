"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Brain, TrendingUp, Users, AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";
import { GradientBackground } from "@/components/shared/GradientBackground";
import { GlassCard } from "@/components/shared/GlassCard";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push('/login');
  };

  const handleWatchDemo = () => {
    alert('🎥 Demo video coming soon! For now, click "Get Started Free" to see the dashboard.');
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Predictions",
      description: "Predict sprint failures before they happen with 87% accuracy",
      stat: "87%",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: TrendingUp,
      title: "Real-time Analytics",
      description: "Monitor sprint health and team velocity in real-time",
      stat: "24/7",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Users,
      title: "Team Workload",
      description: "Balance workload and prevent burnout automatically",
      stat: "100%",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: AlertTriangle,
      title: "Risk Detection",
      description: "Identify blockers and dependencies before they impact delivery",
      stat: "0",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const stats = [
    { label: "Sprint Success Rate", value: 94, suffix: "%" },
    { label: "Teams Using", value: 1250, suffix: "+" },
    { label: "Sprints Analyzed", value: 50000, suffix: "+" },
    { label: "Hours Saved", value: 125000, suffix: "+" }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a0f]">
      <GradientBackground />
      
      {/* Hero Section */}
      <div className="relative z-10">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="container mx-auto px-6 pt-20 pb-32"
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-blue-500/30 text-blue-300">
              <Zap className="w-3 h-3 mr-1" />
              AI-Powered Sprint Management
            </Badge>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              SprintShield AI
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-8">
              Predict, prevent, and resolve sprint issues before they impact delivery.
              <br />
              <span className="text-blue-400">The future of agile project management is here.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                onClick={handleGetStarted}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg"
              >
                <Shield className="w-5 h-5 mr-2" />
                Get Started Free
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleWatchDemo}
                className="border-blue-500/30 text-blue-300 hover:bg-blue-500/10 px-8 py-6 text-lg"
              >
                Watch Demo
              </Button>
            </div>
          </motion.div>

          {/* Stats Section */}
          <motion.div variants={fadeInUp} className="mb-20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <GlassCard key={index} className="text-center p-6">
                  <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                    <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </GlassCard>
              ))}
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div variants={fadeInUp} className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-white">
              Powerful Features for Modern Teams
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <GlassCard className="p-8 h-full">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-semibold text-white mb-3">
                      {feature.title}
                    </h3>
                    
                    <p className="text-gray-400 mb-4">
                      {feature.description}
                    </p>
                    
                    <div className={`text-3xl font-bold bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent`}>
                      {feature.stat}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div variants={fadeInUp}>
            <GlassCard className="p-12 text-center bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20">
              <h2 className="text-4xl font-bold text-white mb-4">
                Ready to Transform Your Sprints?
              </h2>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                Join thousands of teams using SprintShield AI to deliver projects on time, every time.
              </p>
              <Button
                size="lg"
                onClick={handleGetStarted}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-6 text-lg"
              >
                Start Your Free Trial
              </Button>
              <p className="text-sm text-gray-500 mt-4">
                No credit card required • 14-day free trial • Cancel anytime
              </p>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        animate={{
          y: [0, 20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
}

// Made with Bob
