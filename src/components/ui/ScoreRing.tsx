'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { gradeColors } from '@/lib/utils';
import type { Grade } from '@/types';

interface ScoreRingProps {
  score: number;
  grade: Grade;
  size?: number;       // px — default 80
  strokeWidth?: number;
  showLabel?: boolean; // show "/ 100" sub-label
  className?: string;
}

export default function ScoreRing({
  score,
  grade,
  size = 80,
  strokeWidth = 6,
  showLabel = false,
  className,
}: ScoreRingProps) {
  const circleRef = useRef<SVGCircleElement>(null);
  const colors    = gradeColors(grade);
  const radius    = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const center    = size / 2;

  // Animate the ring fill on mount
  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    const target = (score / 100) * circumference;
    // Start at 0
    el.style.strokeDasharray  = `0 ${circumference}`;
    // Animate to target after a short delay (lets React paint first)
    const raf = requestAnimationFrame(() => {
      el.style.transition = 'stroke-dasharray 1.2s cubic-bezier(0.16,1,0.3,1)';
      el.style.strokeDasharray = `${target} ${circumference}`;
    });
    return () => cancelAnimationFrame(raf);
  }, [score, circumference]);

  const fontSize = size < 70 ? Math.round(size * 0.22) : Math.round(size * 0.2);

  return (
    <div
      className={cn('relative flex-shrink-0', className)}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: 'rotate(-90deg)' }}
        aria-label={`Score ${score} out of 100, grade ${grade}`}
        role="img"
      >
        {/* Track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          className="stroke-gray-100 dark:stroke-gray-800"
          strokeWidth={strokeWidth}
        />
        {/* Fill — animated via ref */}
        <circle
          ref={circleRef}
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          className={colors.ring}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`0 ${circumference}`}
        />
      </svg>

      {/* Center label */}
      <div
        className={cn(
          'absolute inset-0 flex flex-col items-center justify-center',
          colors.text,
        )}
      >
        <span
          className="font-mono font-bold leading-none"
          style={{ fontSize }}
        >
          {score}
        </span>
        {showLabel && (
          <span className="text-[10px] text-gray-400 dark:text-gray-600 leading-none mt-0.5">
            /100
          </span>
        )}
      </div>
    </div>
  );
}
