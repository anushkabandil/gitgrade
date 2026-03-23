import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchRepo } from '@/lib/github';
import { scoreRepo } from '@/lib/scoring';
import RepoHeroCard from '@/components/repo/RepoHeroCard';
import Link from 'next/link';

interface Props {
  params: Promise<{ owner: string; repo: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { owner, repo } = await params;
  return {
    title: `${owner}/${repo} — Repository Grade`,
    description: `GitGrade analysis for ${owner}/${repo}.`,
  };
}

export default async function RepoResultPage({ params }: Props) {
  const { owner, repo } = await params;

  let repoData: Awaited<ReturnType<typeof fetchRepo>>;
  try {
    repoData = await fetchRepo(owner, repo);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : '';
    if (msg === 'not_found') notFound();
    return (
      <div className="py-16 text-center animate-rise">
        <div className="inline-flex items-center gap-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 rounded-xl px-5 py-4 text-sm">
          <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {msg === 'rate_limit'
            ? 'GitHub API rate limit reached. Add GITHUB_TOKEN or wait a minute.'
            : 'Failed to load repository. Please try again.'}
        </div>
      </div>
    );
  }

  const scoring = scoreRepo(repoData);

  return (
    <div className="py-6">
      {/* Back link */}
      <div className="mb-4">
        <Link
          href="/repo"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Analyze another repo
        </Link>
      </div>

      <RepoHeroCard repo={repoData} scoring={scoring} />

      {/* Owner profile link */}
      <div className="mt-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
            Want to grade the owner&apos;s full profile?
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            See all repos, total stars, and an overall developer score.
          </p>
        </div>
        <Link
          href={`/profile/${repoData.owner.login}`}
          className="flex-shrink-0 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
        >
          Grade @{repoData.owner.login} →
        </Link>
      </div>
    </div>
  );
}
