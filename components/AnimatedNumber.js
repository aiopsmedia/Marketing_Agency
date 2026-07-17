'use client';
import { useEffect, useRef, useState, useMemo } from 'react';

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

export default function AnimatedNumber({ value, duration = 1000, prefix = '', suffix = '' }) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef(null);

  const target = useMemo(() => parseTarget(value), [value]);

  useEffect(() => {
    setDisplay(0);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(target * eased));
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [target, duration]);

  const fmt = display >= 10000000 ? `${(display / 10000000).toFixed(1)}Cr` :
    display >= 100000 ? `${(display / 100000).toFixed(1)}L` :
    display >= 1000 ? `${(display / 1000).toFixed(1)}K` : display.toLocaleString('en-IN');

  return <span>{prefix}{fmt}{suffix}</span>;
}
