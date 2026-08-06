import { type ReactNode } from 'react';

const variants = {
  brand: 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300',
  accent: 'bg-accent-50 text-accent-700 dark:bg-accent-500/15 dark:text-accent-300',
  success: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-300',
  warning: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-300',
  danger: 'bg-danger-50 text-danger-700 dark:bg-danger-500/15 dark:text-danger-300',
  neutral: 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300',
};

const matchColor = (pct: number) =>
  pct >= 85 ? 'success' : pct >= 70 ? 'brand' : pct >= 50 ? 'warning' : 'danger';

interface BadgeProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  matchPct?: number;
  icon?: ReactNode;
  className?: string;
}

export function Badge({ children, variant = 'neutral', matchPct, icon, className = '' }: BadgeProps) {
  const v = matchPct !== undefined ? matchColor(matchPct) : variant;
  return (
    <span className={`chip ${variants[v]} ${className}`}>
      {icon}
      {children}
    </span>
  );
}
