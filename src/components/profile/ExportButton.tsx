'use client';

import { downloadReport } from '@/lib/utils';
import type { GitHubUser, GitHubRepo, ProfileScore } from '@/types';

interface ExportButtonProps {
  user: GitHubUser;
  repos: GitHubRepo[];
  scoring: ProfileScore;
}

export default function ExportButton({ user, repos, scoring }: ExportButtonProps) {
  function handleExport() {
    downloadReport(
      {
        profile: {
          login: user.login,
          name: user.name,
          bio: user.bio,
          followers: user.followers,
          following: user.following,
          public_repos: user.public_repos,
          created_at: user.created_at,
          location: user.location,
          blog: user.blog,
          company: user.company,
        },
        scoring: {
          score: scoring.score,
          grade: scoring.grade,
          totalStars: scoring.totalStars,
          activeRepos: scoring.activeRepos,
          breakdown: scoring.breakdown,
          insights: scoring.insights,
        },
        topRepos: repos.slice(0, 10).map((r) => ({
          name: r.name,
          stars: r.stargazers_count,
          forks: r.forks_count,
          language: r.language,
          pushed_at: r.pushed_at,
        })),
      },
      `gitgrade-${user.login}-${Date.now()}.json`,
    );
  }

  return (
    <button
      onClick={handleExport}
      className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200 hover:border-gray-300 dark:hover:border-gray-600 transition-all"
    >
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="7 10 12 15 17 10"/>
        <line x1="12" y1="15" x2="12" y2="3"/>
      </svg>
      Export Report (JSON)
    </button>
  );
}
