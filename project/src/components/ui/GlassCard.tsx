import { type ReactNode, type HTMLAttributes } from 'react';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  className?: string;
}

export function GlassCard({ children, hover = false, className = '', ...props }: GlassCardProps) {
  return (
    <div
      className={`glass-card p-5 ${hover ? 'hover:-translate-y-1 hover:shadow-xl cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
