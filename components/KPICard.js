'use client';
import { useEffect, useRef, useState, useMemo } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

function parseTarget(value) {
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    const cleaned = value.replace(/[₹,%\s]/g, '');
    if (cleaned.endsWith('Cr')) return parseFloat(cleaned) * 10000000;
    if (cleaned.endsWith('L')) return parseFloat(cleaned) * 100000;
    if (cleaned.endsWith('K')) return parseFloat(cleaned) * 1000;
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  }
  return 0;
}

function formatDisplay(value, displayValue) {
  if (typeof value === 'string') return value;
  if (displayValue >= 10000000) return `${(displayValue / 10000000).toFixed(1)}Cr`;
  if (displayValue >= 100000) return `${(displayValue / 100000).toFixed(1)}L`;
  if (displayValue >= 1000) return `${(displayValue / 1000).toFixed(1)}K`;
  return displayValue.toLocaleString('en-IN');
}

export default function KPICard({ title, value, change, icon: Icon, color = '#2563EB', prefix = '', suffix = '', delay = 0 }) {
  const [displayValue, setDisplayValue] = useState(0);
  const rafRef = useRef(null);
  const timerRef = useRef(null);

  const target = useMemo(() => parseTarget(value), [value]);

  useEffect(() => {
    setDisplayValue(0);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    timerRef.current = setTimeout(() => {
      const duration = 1200;
      const startTime = Date.now();
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.floor(target * eased));
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(animate);
        }
      };
      rafRef.current = requestAnimationFrame(animate);
    }, delay);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, delay]);

  const formattedValue = formatDisplay(value, displayValue);

  return (
    <div
      className="glass-card p-5 animate-fadeIn group cursor-default"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <p className="text-[13px] font-medium text-[var(--color-text-muted)] mb-1">{title}</p>
          <p className="text-2xl font-bold text-white tracking-tight">
            {prefix}{formattedValue}{suffix}
          </p>
        </div>
        {Icon && (
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
            style={{ background: `${color}20`, color }}
          >
            <Icon size={20} />
          </div>
        )}
      </div>
      {change !== undefined && (
        <div className="flex items-center gap-1.5">
          {change > 0 ? (
            <TrendingUp size={14} className="text-[var(--color-secondary)]" />
          ) : change < 0 ? (
            <TrendingDown size={14} className="text-[var(--color-danger)]" />
          ) : (
            <Minus size={14} className="text-[var(--color-text-muted)]" />
          )}
          <span className={`text-[12px] font-semibold ${change > 0 ? 'text-[var(--color-secondary)]' : change < 0 ? 'text-[var(--color-danger)]' : 'text-[var(--color-text-muted)]'}`}>
            {change > 0 ? '+' : ''}{change}%
          </span>
          <span className="text-[11px] text-[var(--color-text-muted)]">vs last month</span>
        </div>
      )}
    </div>
  );
}
