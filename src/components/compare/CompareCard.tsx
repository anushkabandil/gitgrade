import Image from 'next/image';
import { fmt } from '@/lib/scoring';
import { gradeColors } from '@/lib/utils';
import { ScoreRing, GradeBadge, InsightList } from '@/components/ui';
import type { GitHubUser, ProfileScore } from '@/types';

interface CompareCardProps {
  user: GitHubUser;
  scoring: ProfileScore;
  isWinner: boolean;
}

export default function CompareCard({ user, scoring, isWinner }: CompareCardProps) {
  const colors = gradeColors(scoring.grade);

  return (
    <div
      className={`rounded-2xl border bg-white dark:bg-gray-900 p-5 transition-all ${
        isWinner
          ? 'border-emerald-300 dark:border-emerald-700 ring-1 ring-emerald-200 dark:ring-emerald-900'
          : 'border-gray-100 dark:border-gray-800'
      }`}
    >
      {/* Avatar + name */}
      <div className="text-center mb-4">
        <Image
          src={user.avatar_url}
          alt={user.login}
          width={64}
          height={64}
          className="rounded-xl border-2 border-gray-100 dark:border-gray-800 mx-auto mb-2.5"
        />
        <p className="font-extrabold text-gray-900 dark:text-gray-100 text-base leading-tight">
          {user.name || user.login}
        </p>
        <p className="text-xs text-gray-400 mt-0.5">@{user.login}</p>
        {isWinner && (
          <span className="inline-flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold px-2.5 py-1 rounded-full mt-2">
            🏆 Winner
          </span>
        )}
      </div>

      {/* Ring + badge */}
      <div className="flex justify-center mb-3">
        <ScoreRing score={scoring.score} grade={scoring.grade} size={80} />
      </div>
      <div className="flex justify-center mb-4">
        <GradeBadge grade={scoring.grade} score={scoring.score} size="sm" showLabel={false} />
      </div>

      {/* Mini stats */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {[
          { label: 'Followers', value: fmt(user.followers) },
          { label: 'Stars',     value: fmt(scoring.totalStars) },
          { label: 'Repos',     value: String(user.public_repos) },
          { label: 'Active',    value: String(scoring.activeRepos) },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2.5 text-center"
          >
            <p className="text-base font-bold font-mono text-gray-900 dark:text-gray-100">{value}</p>
            <p className="text-[10px] uppercase tracking-wider text-gray-400 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Top 3 insights */}
      <InsightList insights={scoring.insights} max={3} />
    </div>
  );
}
