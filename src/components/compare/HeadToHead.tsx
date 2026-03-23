import { fmt } from '@/lib/scoring';
import { SectionTitle } from '@/components/ui';
import type { GitHubUser, ProfileScore } from '@/types';

interface HeadToHeadProps {
  userA: GitHubUser;
  userB: GitHubUser;
  scoreA: ProfileScore;
  scoreB: ProfileScore;
}

interface Row {
  label: string;
  a: number;
  b: number;
}

export default function HeadToHead({ userA, userB, scoreA, scoreB }: HeadToHeadProps) {
  const rows: Row[] = [
    { label: 'Overall Score', a: scoreA.score,         b: scoreB.score },
    { label: 'Followers',     a: userA.followers,      b: userB.followers },
    { label: 'Total Stars',   a: scoreA.totalStars,    b: scoreB.totalStars },
    { label: 'Repositories',  a: userA.public_repos,   b: userB.public_repos },
    { label: 'Active Repos',  a: scoreA.activeRepos,   b: scoreB.activeRepos },
  ];

  return (
    <div className="rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 mt-4">
      <SectionTitle>Head-to-Head</SectionTitle>

      {/* Column headers */}
      <div className="grid grid-cols-[1fr_80px_1fr] gap-2 mb-3 text-xs font-bold text-gray-500 dark:text-gray-400">
        <span className="text-left truncate">{userA.login}</span>
        <span className="text-center">Metric</span>
        <span className="text-right truncate">{userB.login}</span>
      </div>

      <div className="space-y-4">
        {rows.map(({ label, a, b }) => {
          const max = Math.max(a, b, 1);
          const pctA = Math.round((a / max) * 100);
          const pctB = Math.round((b / max) * 100);
          const aWins = a >= b;

          return (
            <div key={label}>
              <div className="grid grid-cols-[1fr_80px_1fr] gap-2 items-center mb-1.5">
                <span className={`text-xs font-bold text-right ${aWins ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400 dark:text-gray-600'}`}>
                  {fmt(a)}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 text-center">
                  {label}
                </span>
                <span className={`text-xs font-bold text-left ${!aWins ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400 dark:text-gray-600'}`}>
                  {fmt(b)}
                </span>
              </div>

              <div className="grid grid-cols-[1fr_80px_1fr] gap-2 items-center">
                {/* Bar A — grows from right */}
                <div className="h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden flex justify-end">
                  <div
                    className={`h-full rounded-full ${aWins ? 'bg-emerald-500' : 'bg-gray-300 dark:bg-gray-700'}`}
                    style={{ width: `${pctA}%` }}
                  />
                </div>
                <div />
                {/* Bar B — grows from left */}
                <div className="h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${!aWins ? 'bg-emerald-500' : 'bg-gray-300 dark:bg-gray-700'}`}
                    style={{ width: `${pctB}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
