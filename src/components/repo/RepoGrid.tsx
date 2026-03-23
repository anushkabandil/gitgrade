'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { sortRepos } from '@/lib/scoring';
import { SectionTitle } from '@/components/ui';
import RepoCard from './RepoCard';
import type { GitHubRepo, RepoSortMode } from '@/types';

const SORTS: { label: string; value: RepoSortMode }[] = [
  { label: 'Score',   value: 'score' },
  { label: 'Stars',   value: 'stars' },
  { label: 'Forks',   value: 'forks' },
  { label: 'Updated', value: 'updated' },
  { label: 'Name',    value: 'name' },
];

const PAGE_SIZE = 12;

interface RepoGridProps {
  repos: GitHubRepo[];
}

export default function RepoGrid({ repos }: RepoGridProps) {
  const [sort, setSort]       = useState<RepoSortMode>('score');
  const [showAll, setShowAll] = useState(false);

  const sorted  = sortRepos(repos, sort);
  const visible = showAll ? sorted : sorted.slice(0, PAGE_SIZE);

  return (
    <div>
      <div className="flex items-center gap-3 mb-3 flex-wrap">
        <SectionTitle className="flex-1 mb-0">
          Top Repositories ({repos.length})
        </SectionTitle>

        {/* Sort controls */}
        <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800/60 rounded-xl p-1">
          {SORTS.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => { setSort(value); setShowAll(false); }}
              className={cn(
                'px-3 py-1 rounded-lg text-xs font-medium transition-all duration-150',
                sort === value
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm font-semibold'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {visible.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>

      {repos.length > PAGE_SIZE && !showAll && (
        <button
          onClick={() => setShowAll(true)}
          className="mt-4 w-full py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Show all {repos.length} repositories
        </button>
      )}
    </div>
  );
}
