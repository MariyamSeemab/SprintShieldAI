import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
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

export function getSeverityColor(severity: string): string {
  const colors: Record<string, string> = {
    low: 'from-green-400 to-emerald-400',
    medium: 'from-yellow-400 to-orange-400',
    high: 'from-orange-400 to-red-400',
    critical: 'from-red-400 to-pink-400',
  };
  return colors[severity] || colors.medium;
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

export function getTrendIcon(trend: 'up' | 'down' | 'stable'): string {
  const icons: Record<string, string> = {
    up: '↗',
    down: '↘',
    stable: '→',
  };
  return icons[trend] || icons.stable;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}
