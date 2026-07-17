'use client';

export function SkeletonCard() {
  return (
    <div className="glass-card-static p-6">
      <div className="skeleton h-4 w-24 mb-3" />
      <div className="skeleton h-8 w-32 mb-3" />
      <div className="skeleton h-3 w-20" />
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 py-3 border-b border-white/[0.04]">
      <div className="skeleton w-8 h-8 rounded-full" />
      <div className="flex-1">
        <div className="skeleton h-3 w-40 mb-2" />
        <div className="skeleton h-2.5 w-24" />
      </div>
      <div className="skeleton h-6 w-16 rounded-full" />
    </div>
  );
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="space-y-1">
      {Array.from({ length: rows }, (_, i) => <SkeletonRow key={i} />)}
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div className="glass-card-static p-6">
      <div className="skeleton h-4 w-32 mb-4" />
      <div className="skeleton h-48 w-full rounded-lg" />
    </div>
  );
}
