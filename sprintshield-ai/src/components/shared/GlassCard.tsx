"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  glowColor?: "blue" | "purple" | "cyan" | "pink";
  onClick?: () => void;
}

export function GlassCard({
  children,
  className,
  hover = false,
  glow = false,
  glowColor = "blue",
  onClick,
}: GlassCardProps) {
  const glowClasses = {
    blue: "neon-glow-blue",
    purple: "neon-glow-purple",
    cyan: "neon-glow-cyan",
    pink: "shadow-[0_0_30px_rgba(255,0,110,0.3)]",
  };

  return (
    <motion.div
      className={cn(
        "glass-card p-6",
        hover && "cursor-pointer transition-all duration-200",
        glow && glowClasses[glowColor],
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={
        hover
          ? {
              y: -5,
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
              transition: { duration: 0.2 },
            }
          : undefined
      }
      whileTap={hover ? { scale: 0.98 } : undefined}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

// Made with Bob
