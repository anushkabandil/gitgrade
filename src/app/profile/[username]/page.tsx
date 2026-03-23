import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchProfileData } from '@/lib/github';
import { scoreProfile, fmt } from '@/lib/scoring';
import { StatCard, InsightList, SectionTitle } from '@/components/ui';
import ProfileCard from '@/components/profile/ProfileCard';
import ScoreBreakdownCard from '@/components/profile/ScoreBreakdownCard';
import RepoGrid from '@/components/repo/RepoGrid';
import ExportButton from '@/components/profile/ExportButton';

interface Props {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  return {
    title: `${username} — GitHub Profile Grade`,
    description: `View the GitGrade score and analysis for GitHub user @${username}.`,
  };
}

export default async function ProfilePage({ params }: Props) {
  const { username } = await params;

  let data: Awaited<ReturnType<typeof fetchProfileData>>;
  try {
    data = await fetchProfileData(username);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : '';
    if (msg === 'not_found') notFound();
    // For rate-limit or other errors, render an error UI
    return (
      <div className="py-16 text-center animate-rise">
        <div className="inline-flex items-center gap-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 rounded-xl px-5 py-4 text-sm">
          <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {msg === 'rate_limit'
            ? 'GitHub API rate limit reached. Add GITHUB_TOKEN or wait a minute.'
            : 'Failed to load profile. Please try again.'}
        </div>
      </div>
    );
  }

  const { user, repos } = data;
  const scoring = scoreProfile(user, repos);

  return (
    <div className="py-6 space-y-4 animate-rise">
      {/* Profile hero */}
      <ProfileCard user={user} scoring={scoring} />

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          label="Followers"
          value={fmt(user.followers)}
          sub={`${fmt(user.following)} following`}
        />
        <StatCard
          label="Total Stars"
          value={fmt(scoring.totalStars)}
          sub="across all repos"
        />
        <StatCard
          label="Repositories"
          value={String(user.public_repos)}
          sub={`${scoring.activeRepos} active recently`}
        />
        <StatCard
          label="Member Since"
          value={String(new Date(user.created_at).getFullYear())}
          sub={user.location ?? ''}
        />
      </div>

      {/* Two-column: insights + breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <SectionTitle>Insights & Recommendations</SectionTitle>
          <InsightList insights={scoring.insights} />
        </div>
        <div className="space-y-4">
          <ScoreBreakdownCard scoring={scoring} />
          <ExportButton user={user} repos={repos} scoring={scoring} />
        </div>
      </div>

      {/* Repo grid */}
      <RepoGrid repos={repos} />
    </div>
  );
}
