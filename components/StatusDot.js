'use client';
import { cn } from '../lib/utils';

export default function StatusDot({ status, size = 'sm' }) {
  const sizeMap = { xs: 'w-2 h-2', sm: 'w-2.5 h-2.5', md: 'w-3 h-3', lg: 'w-3.5 h-3.5' };
  const colorMap = {
    active: 'bg-[#22C55E] shadow-[0_0_8px_rgba(34,197,94,0.6)]',
    paused: 'bg-[#94A3B8]',
    completed: 'bg-[#3B82F6]',
    failed: 'bg-[#EF4444]',
    pending: 'bg-[#F59E0B]',
  };
  const isBlinking = status === 'active' || status === 'pending';

  return (
    <span
      className={cn(
        'rounded-full inline-block flex-shrink-0',
        sizeMap[size] || sizeMap.sm,
        colorMap[status] || colorMap.pending,
        isBlinking && 'animate-blink'
      )}
    />
  );
}
