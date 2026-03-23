import { fmt, timeAgo } from '@/lib/scoring';
import { langColor, gradeColors } from '@/lib/utils';
import { ScoreRing, GradeBadge, StatCard, SectionTitle, InsightList } from '@/components/ui';
import type { GitHubRepo, RepoScore } from '@/types';

interface RepoHeroCardProps {
  repo: GitHubRepo;
  scoring: RepoScore;
}

export default function RepoHeroCard({ repo, scoring }: RepoHeroCardProps) {
  const colors  = gradeColors(scoring.grade);
  const daysSince = Math.round((Date.now() - new Date(repo.pushed_at).getTime()) / 86_400_000);

  return (
    <div className="space-y-4 animate-rise">
      {/* Hero */}
      <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row gap-5 items-start">
          {/* Icon */}
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
            </svg>
          </div>

          <div className="flex-1 min-w-0">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl font-extrabold text-blue-600 dark:text-blue-400 hover:underline tracking-tight"
            >
              {repo.full_name}
            </a>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1.5 leading-relaxed">
              {repo.description || 'No description provided.'}
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {repo.language && (
                <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-2.5 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full" style={{ background: langColor(repo.language) }} />
                  {repo.language}
                </span>
              )}
              {repo.license ? (
                <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-2.5 py-1 rounded-full">
                  📄 {repo.license.spdx_id}
                </span>
              ) : (
                <span className="text-xs text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900 px-2.5 py-1 rounded-full">
                  No license
                </span>
              )}
              {repo.topics?.slice(0, 5).map((t) => (
                <span key={t} className="text-xs text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 px-2.5 py-1 rounded-full">
                  #{t}
                </span>
              ))}
            </div>
          </div>

          {/* Score panel */}
          <div className={`flex-shrink-0 flex flex-col items-center gap-2 rounded-2xl border px-5 py-4 ${colors.bg} ${colors.border}`}>
            <p className={`text-4xl font-black font-mono tracking-tight ${colors.text}`}>{scoring.grade}</p>
            <ScoreRing score={scoring.score} grade={scoring.grade} size={64} />
            <p className={`text-xs font-semibold ${colors.text} opacity-70`}>{scoring.score}/100</p>
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-gray-100 dark:border-gray-800">
          <GradeBadge grade={scoring.grade} score={scoring.score} />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Stars"        value={`★ ${fmt(repo.stargazers_count)}`} />
        <StatCard label="Forks"        value={`⑂ ${fmt(repo.forks_count)}`} />
        <StatCard label="Open Issues"  value={String(repo.open_issues_count)} />
        <StatCard label="Days Since Push" value={`${daysSince}d`} sub={timeAgo(repo.pushed_at)} />
      </div>

      {/* Insights */}
      <div className="rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
        <SectionTitle>Insights & Recommendations</SectionTitle>
        <InsightList insights={scoring.insights} />
      </div>
    </div>
  );
}
