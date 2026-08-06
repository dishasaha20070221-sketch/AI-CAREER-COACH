import { type ReactNode } from 'react';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({ icon, label, value, trend, trendUp, color = 'brand', delay }: {
  icon: string; label: string; value: string | number; trend?: string; trendUp?: boolean; color?: 'brand' | 'accent' | 'success' | 'warning' | 'danger'; delay?: number;
}) {
  const Icon = (Icons as any)[icon] || Icons.Circle;
  const colorMap = {
    brand: 'from-brand-500 to-brand-600 shadow-brand-500/25',
    accent: 'from-accent-500 to-accent-600 shadow-accent-500/25',
    success: 'from-success-500 to-success-600 shadow-success-500/25',
    warning: 'from-warning-500 to-warning-600 shadow-warning-500/25',
    danger: 'from-danger-500 to-danger-600 shadow-danger-500/25',
  };
  return (
    <div className="glass-card animate-fade-in p-5" style={{ animationDelay: `${delay || 0}ms` }}>
      <div className="flex items-center justify-between">
        <div className={cn('flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg', colorMap[color])}>
          <Icon className="h-5 w-5" />
        </div>
        {trend && (
          <span className={cn('flex items-center gap-1 text-xs font-bold', trendUp ? 'text-success-600' : 'text-danger-600')}>
            {trendUp ? <Icons.TrendingUp className="h-3.5 w-3.5" /> : <Icons.TrendingDown className="h-3.5 w-3.5" />}
            {trend}
          </span>
        )}
      </div>
      <p className="mt-3 font-display text-2xl font-extrabold text-ink-900 dark:text-white">{value}</p>
      <p className="text-xs text-ink-400">{label}</p>
    </div>
  );
}

export function SectionCard({ title, subtitle, icon, action, children, className }: {
  title?: string; subtitle?: string; icon?: string; action?: ReactNode; children: ReactNode; className?: string;
}) {
  const Icon = icon ? (Icons as any)[icon] : null;
  return (
    <div className={cn('glass-card p-5', className)}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {Icon && (
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand-soft">
                <Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" />
              </div>
            )}
            <div>
              {title && <h3 className="font-display text-sm font-bold text-ink-900 dark:text-white">{title}</h3>}
              {subtitle && <p className="text-[11px] text-ink-400">{subtitle}</p>}
            </div>
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function EmptyHint({ icon = 'Sparkles', title, desc }: { icon?: string; title: string; desc?: string }) {
  const Icon = (Icons as any)[icon];
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <Icon className="mb-3 h-10 w-10 text-ink-300 dark:text-ink-600" />
      <p className="font-display text-sm font-bold text-ink-500 dark:text-ink-300">{title}</p>
      {desc && <p className="mt-1 max-w-xs text-xs text-ink-400">{desc}</p>}
    </div>
  );
}
