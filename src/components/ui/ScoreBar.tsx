'use client';

import { useEffect, useRef } from 'react';
import { cn, gradeColors } from '@/lib/utils';
import type { Grade } from '@/types';

interface ScoreBarProps {
  score: number;
  grade: Grade;
  showValue?: boolean;
  height?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function ScoreBar({
  score,
  grade,
  showValue = false,
  height = 'md',
  className,
}: ScoreBarProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const colors = gradeColors(grade);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    el.style.width = '0%';
    const raf = requestAnimationFrame(() => {
      el.style.transition = 'width 1.2s cubic-bezier(0.16,1,0.3,1)';
      el.style.width = `${score}%`;
    });
    return () => cancelAnimationFrame(raf);
  }, [score]);

  const heights = { sm: 'h-1', md: 'h-1.5', lg: 'h-2' };

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className={cn('flex-1 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden', heights[height])}>
        <div
          ref={barRef}
          className={cn('h-full rounded-full', colors.ring.replace('stroke-', 'bg-'))}
          style={{ width: '0%' }}
        />
      </div>
      {showValue && (
        <span className={cn('text-xs font-bold font-mono min-w-[28px] text-right', colors.text)}>
          {score}
        </span>
      )}
    </div>
  );
}
