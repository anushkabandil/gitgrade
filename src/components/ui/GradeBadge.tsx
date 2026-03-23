import { cn, gradeColors } from '@/lib/utils';
import { gradeLabel } from '@/lib/scoring';
import type { Grade } from '@/types';

interface GradeBadgeProps {
  grade: Grade;
  score: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function GradeBadge({
  grade,
  score,
  showLabel = true,
  size = 'md',
  className,
}: GradeBadgeProps) {
  const colors = gradeColors(grade);

  const sizeClasses = {
    sm: 'text-[11px] px-2.5 py-0.5',
    md: 'text-xs px-3 py-1',
    lg: 'text-sm px-4 py-1.5',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-bold tracking-wide',
        colors.bg,
        colors.text,
        sizeClasses[size],
        className,
      )}
    >
      Grade {grade}
      {showLabel && (
        <>
          <span className="opacity-40">·</span>
          <span>{score}/100</span>
          <span className="opacity-40">·</span>
          <span>{gradeLabel(grade)}</span>
        </>
      )}
    </span>
  );
}
