import { cn, insightColors } from '@/lib/utils';
import type { Insight } from '@/types';

const ICONS: Record<string, React.ReactNode> = {
  pos: (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  neg: (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  neu: (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    </svg>
  ),
  inf: (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  ),
};

interface InsightListProps {
  insights: Insight[];
  max?: number; // limit visible insights
}

export default function InsightList({ insights, max }: InsightListProps) {
  const visible = max ? insights.slice(0, max) : insights;

  return (
    <ul className="flex flex-col gap-2">
      {visible.map((item, i) => {
        const c = insightColors(item.type);
        return (
          <li
            key={i}
            className={cn(
              'flex items-start gap-2.5 rounded-lg px-3 py-2.5 text-sm leading-snug',
              c.bg,
              c.text,
            )}
          >
            <span className={cn('flex-shrink-0 mt-px', c.icon)}>
              {ICONS[item.type]}
            </span>
            <span>{item.message}</span>
          </li>
        );
      })}
    </ul>
  );
}
