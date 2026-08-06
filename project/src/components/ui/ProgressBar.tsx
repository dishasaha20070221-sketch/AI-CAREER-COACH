interface ProgressBarProps {
  value: number;
  max?: number;
  color?: 'brand' | 'accent' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
  animate?: boolean;
}

const colorMap = {
  brand: 'from-brand-400 to-brand-600',
  accent: 'from-accent-400 to-accent-600',
  success: 'from-success-400 to-success-600',
  warning: 'from-warning-400 to-warning-600',
  danger: 'from-danger-400 to-danger-600',
};

const sizeMap = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };

export function ProgressBar({
  value, max = 100, color = 'brand', size = 'md', showLabel = false, label, animate = true,
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="w-full">
      {(showLabel || label) && (
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-ink-600 dark:text-ink-300">{label}</span>
          {showLabel && <span className="text-xs font-bold text-ink-700 dark:text-ink-200">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={`w-full overflow-hidden rounded-full bg-ink-200/60 dark:bg-ink-800 ${sizeMap[size]}`}>
        <div
          className={`h-full rounded-full bg-gradient-to-r ${colorMap[color]} ${animate ? 'transition-all duration-700 ease-out' : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
