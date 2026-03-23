import { gradeColors } from '@/lib/utils';
import { SectionTitle } from '@/components/ui';
import type { ProfileScore } from '@/types';

interface Props { scoring: ProfileScore }

export default function ScoreBreakdownCard({ scoring }: Props) {
  const entries = Object.values(scoring.breakdown);

  return (
    <div className="rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
      <SectionTitle>Score Breakdown</SectionTitle>
      <div className="space-y-3">
        {entries.map((entry) => {
          const pct = Math.round((entry.value / entry.max) * 100);
          const colors = gradeColors(
            pct >= 80 ? 'A' : pct >= 60 ? 'B' : pct >= 40 ? 'C' : 'D',
          );
          return (
            <div key={entry.label}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-600 dark:text-gray-400">{entry.label}</span>
                <span className="font-mono font-semibold text-gray-900 dark:text-gray-100">
                  {entry.value}/{entry.max}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                <div
                  className={`h-full rounded-full ${colors.ring.replace('stroke-', 'bg-')}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
