import Image from 'next/image';
import { fmt, timeAgo } from '@/lib/scoring';
import { gradeColors } from '@/lib/utils';
import { ScoreRing, GradeBadge } from '@/components/ui';
import type { GitHubUser, ProfileScore } from '@/types';

interface ProfileCardProps {
  user: GitHubUser;
  scoring: ProfileScore;
}

export default function ProfileCard({ user, scoring }: ProfileCardProps) {
  const colors = gradeColors(scoring.grade);

  const tags: { icon: React.ReactNode; text: string; href?: string }[] = [];

  if (user.location) tags.push({ icon: <LocationIcon />, text: user.location });
  if (user.company)  tags.push({ icon: <CompanyIcon />,  text: user.company.replace(/^@/, '') });
  if (user.blog) {
    const href = user.blog.startsWith('http') ? user.blog : `https://${user.blog}`;
    tags.push({ icon: <LinkIcon />, text: user.blog, href });
  }
  if (user.twitter_username) {
    tags.push({
      icon: <TwitterIcon />,
      text: `@${user.twitter_username}`,
      href: `https://twitter.com/${user.twitter_username}`,
    });
  }

  return (
    <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 sm:p-7">
      <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-start">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <Image
            src={user.avatar_url}
            alt={`${user.login}'s avatar`}
            width={80}
            height={80}
            className="rounded-2xl border-2 border-gray-100 dark:border-gray-800"
            priority
          />
        </div>

        {/* Meta */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 leading-tight">
                {user.name || user.login}
              </h2>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-0.5">
                @{user.login}
              </p>
            </div>
          </div>

          {user.bio && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2.5 leading-relaxed max-w-lg">
              {user.bio}
            </p>
          )}

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {tags.map((tag, i) => (
                tag.href ? (
                  <a
                    key={i}
                    href={tag.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-2.5 py-1 rounded-full hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <span className="w-3 h-3">{tag.icon}</span>
                    {tag.text}
                  </a>
                ) : (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-2.5 py-1 rounded-full"
                  >
                    <span className="w-3 h-3">{tag.icon}</span>
                    {tag.text}
                  </span>
                )
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-4 mt-4">
            <Stat value={fmt(user.followers)} label="Followers" />
            <Stat value={fmt(user.following)} label="Following" />
            <Stat value={String(user.public_repos)} label="Repos" />
            <Stat value={timeAgo(user.created_at)} label="Joined" />
          </div>
        </div>

        {/* Score panel */}
        <div className={`flex-shrink-0 flex flex-col items-center gap-2 rounded-2xl border px-5 py-4 ${colors.bg} ${colors.border}`}>
          <p className={`text-4xl font-black font-mono tracking-tight ${colors.text}`}>
            {scoring.grade}
          </p>
          <ScoreRing score={scoring.score} grade={scoring.grade} size={64} />
          <p className={`text-xs font-semibold ${colors.text} opacity-70`}>
            {scoring.score} / 100
          </p>
        </div>
      </div>

      {/* Grade summary bar */}
      <div className="mt-5 pt-5 border-t border-gray-100 dark:border-gray-800 flex items-center gap-4 flex-wrap">
        <GradeBadge grade={scoring.grade} score={scoring.score} />
        <span className="text-xs text-gray-400">
          {fmt(scoring.totalStars)} total stars · {scoring.activeRepos} repos active recently
        </span>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-base font-bold text-gray-900 dark:text-gray-100 leading-none">{value}</span>
      <span className="text-[10px] uppercase tracking-widest text-gray-400 mt-0.5">{label}</span>
    </div>
  );
}

// Inline SVG icons (kept tiny — no external dependency)
function LocationIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
}
function CompanyIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
}
function LinkIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>;
}
function TwitterIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>;
}
