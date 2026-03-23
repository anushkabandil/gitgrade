'use client';

import { scoreRepo } from '@/lib/scoring';
import { fmt, timeAgo } from '@/lib/scoring';
import { cn, gradeColors, langColor } from '@/lib/utils';
import type { GitHubRepo } from '@/types';

interface RepoCardProps {
  repo: GitHubRepo;
}

export default function RepoCard({ repo }: RepoCardProps) {
  const { score, grade } = scoreRepo(repo);
  const colors = gradeColors(grade);

  const badgeBg: Record<string, string> = {
    A: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300',
    B: 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300',
    C: 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300',
    D: 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300',
  };

  return (
    <div className="group rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 hover:border-gray-200 dark:hover:border-gray-700 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
      {/* Header row */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline leading-snug break-all"
        >
          {repo.name}
        </a>
        <span className={cn('text-[11px] font-black font-mono px-2 py-0.5 rounded-md flex-shrink-0', badgeBg[grade])}>
          {score}
        </span>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-3 line-clamp-2 min-h-[2.5rem]">
        {repo.description || (
          <span className="italic text-gray-300 dark:text-gray-600">No description</span>
        )}
      </p>

      {/* Chips */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {repo.language && (
          <span className="inline-flex items-center gap-1 text-[11px] text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-2 py-0.5 rounded-md">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: langColor(repo.language) }}
            />
            {repo.language}
          </span>
        )}
        <span className="inline-flex items-center gap-1 text-[11px] text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-2 py-0.5 rounded-md">
          ★ {fmt(repo.stargazers_count)}
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-2 py-0.5 rounded-md">
          ⑂ {fmt(repo.forks_count)}
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-2 py-0.5 rounded-md">
          {timeAgo(repo.pushed_at)}
        </span>
        {repo.license && (
          <span className="inline-flex items-center gap-1 text-[11px] text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-2 py-0.5 rounded-md">
            📄 {repo.license.spdx_id}
          </span>
        )}
      </div>

      {/* Score bar */}
      <div className="flex items-center gap-2">
        <span className="text-[10px] text-gray-400 min-w-[32px]">Score</span>
        <div className="flex-1 h-1 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
          <div
            className={`h-full rounded-full ${colors.ring.replace('stroke-', 'bg-')}`}
            style={{ width: `${score}%` }}
          />
        </div>
        <span className={cn('text-[10px] font-bold font-mono min-w-[20px] text-right', colors.text)}>
          {score}
        </span>
      </div>
    </div>
  );
}
