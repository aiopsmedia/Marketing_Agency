'use client';
import { cn } from '../lib/utils';

export default function GlassCard({ children, className, hover = true, padding = true, ...props }) {
  return (
    <div
      className={cn(
        'glass-card',
        hover && 'hover:translate-y-[-2px] hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)]',
        padding && 'p-6',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
