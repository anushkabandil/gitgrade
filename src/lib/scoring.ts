/**
 * lib/scoring.ts
 * Pure scoring functions — no side effects, fully testable.
 *
 * Profile scoring (max 100):
 *   Followers     → 25 pts  (logarithmic — rewards growth, not just big numbers)
 *   Repo count    → 20 pts
 *   Bio quality   → 10 pts
 *   Completeness  → 15 pts  (name, company, location, blog, twitter)
 *   Total stars   → 15 pts  (logarithmic)
 *   Activity      → 15 pts  (repos pushed in last 6 months)
 *
 * Repo scoring (max 100):
 *   Stars         → 25 pts
 *   Forks         → 10 pts
 *   Description   → 15 pts
 *   License       → 10 pts
 *   Recency       → 20 pts
 *   Issues        → 10 pts
 *   Language      →  5 pts
 *   Topics        →  5 pts
 */

import type {
  GitHubUser,
  GitHubRepo,
  Grade,
  Insight,
  InsightType,
  ProfileScore,
  RepoScore,
  ScoreBreakdown,
} from '@/types';

// ─── Utilities ─────────────────────────────────────────────────────────────────

function ins(type: InsightType, message: string): Insight {
  return { type, message };
}

function logScore(value: number, max: number, scale: number): number {
  return Math.min(max, Math.log10(Math.max(value, 1) + 1) * scale);
}

export function toGrade(score: number): Grade {
  if (score >= 80) return 'A';
  if (score >= 65) return 'B';
  if (score >= 45) return 'C';
  return 'D';
}

export function gradeLabel(grade: Grade): string {
  const labels: Record<Grade, string> = {
    A: 'Excellent',
    B: 'Good',
    C: 'Average',
    D: 'Needs Work',
  };
  return labels[grade];
}

// ─── Profile Scoring ───────────────────────────────────────────────────────────

export function scoreProfile(user: GitHubUser, repos: GitHubRepo[]): ProfileScore {
  const insights: Insight[] = [];
  const breakdown: ScoreBreakdown = {};

  // 1. Followers (max 25)
  const followerScore = Math.round(logScore(user.followers, 25, 10));
  breakdown.followers = { label: 'Followers', value: followerScore, max: 25 };
  if (user.followers >= 10_000) {
    insights.push(ins('pos', `Outstanding — ${fmt(user.followers)} followers puts you in the top tier`));
  } else if (user.followers >= 1_000) {
    insights.push(ins('pos', `Strong community following with ${fmt(user.followers)} followers`));
  } else if (user.followers >= 100) {
    insights.push(ins('neu', `${fmt(user.followers)} followers — growing nicely`));
  } else if (user.followers < 10) {
    insights.push(ins('neg', 'Low follower count — engage more with the community'));
  }

  // 2. Repository count (max 20)
  const ownedRepos = repos.filter((r) => !r.fork);
  const repoScore = Math.min(20, Math.round(ownedRepos.length * 0.5));
  breakdown.repos = { label: 'Repositories', value: repoScore, max: 20 };
  if (ownedRepos.length >= 30) {
    insights.push(ins('pos', `Prolific contributor — ${ownedRepos.length} public repositories`));
  } else if (ownedRepos.length >= 10) {
    insights.push(ins('neu', `${ownedRepos.length} public repositories — solid portfolio`));
  } else if (ownedRepos.length < 5) {
    insights.push(ins('neg', 'Few public repos — consider open-sourcing more work'));
  }

  // 3. Bio (max 10)
  let bioScore = 0;
  if (user.bio && user.bio.trim().length > 10) {
    bioScore = 10;
    insights.push(ins('pos', 'Profile has a descriptive bio — great for discoverability'));
  } else {
    insights.push(ins('neg', 'Add a bio to improve visibility in search results'));
  }
  breakdown.bio = { label: 'Bio', value: bioScore, max: 10 };

  // 4. Profile completeness (max 15)
  let comp = 0;
  if (user.name)             comp += 4;
  if (user.company)          comp += 3;
  if (user.location)         comp += 3;
  if (user.blog)             comp += 5;
  if (user.twitter_username) comp += 3;
  const compScore = Math.min(15, comp);
  breakdown.completeness = { label: 'Profile Completeness', value: compScore, max: 15 };
  if (user.blog) {
    insights.push(ins('pos', `Profile links to ${user.blog}`));
  }
  if (comp < 5) {
    insights.push(ins('neg', 'Fill in location, company, and links for a complete profile'));
  }

  // 5. Total stars (max 15)
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const starScore = Math.round(logScore(totalStars, 15, 6));
  breakdown.stars = { label: 'Total Stars', value: starScore, max: 15 };
  if (totalStars >= 10_000) {
    insights.push(ins('pos', `Exceptional — ${fmt(totalStars)} stars across all repositories`));
  } else if (totalStars >= 100) {
    insights.push(ins('pos', `${fmt(totalStars)} total stars — your work is appreciated`));
  } else if (totalStars < 10) {
    insights.push(ins('neu', 'Build showcase projects and promote them in communities'));
  }

  // 6. Activity — repos pushed in last 6 months (max 15)
  const sixMonthsAgo = Date.now() - 1000 * 60 * 60 * 24 * 30 * 6;
  const activeRepos = repos.filter(
    (r) => new Date(r.pushed_at).getTime() > sixMonthsAgo,
  );
  const activityScore = Math.min(15, Math.round(activeRepos.length * 2));
  breakdown.activity = { label: 'Recent Activity', value: activityScore, max: 15 };
  if (activeRepos.length >= 5) {
    insights.push(ins('pos', 'Highly active — multiple repos updated in the last 6 months'));
  } else if (activeRepos.length === 0) {
    insights.push(ins('neg', 'No recent activity — push some commits to stay visible'));
  }

  // Account age insight (no score impact)
  const years = (Date.now() - new Date(user.created_at).getTime()) / (1000 * 60 * 60 * 24 * 365);
  if (years >= 5) {
    insights.push(ins('inf', `Veteran account — ${Math.floor(years)} years on GitHub`));
  }

  const score = Math.min(
    100,
    Math.round(followerScore + repoScore + bioScore + compScore + starScore + activityScore),
  );

  return {
    score,
    grade: toGrade(score),
    insights,
    totalStars,
    activeRepos: activeRepos.length,
    breakdown,
  };
}

// ─── Repo Scoring ──────────────────────────────────────────────────────────────

export function scoreRepo(repo: GitHubRepo): RepoScore {
  const insights: Insight[] = [];
  const breakdown: ScoreBreakdown = {};

  // 1. Stars (max 25)
  const starScore = Math.round(logScore(repo.stargazers_count, 25, 10));
  breakdown.stars = { label: 'Stars', value: starScore, max: 25 };
  if (repo.stargazers_count >= 1_000) {
    insights.push(ins('pos', `Popular project — ${fmt(repo.stargazers_count)} stars`));
  } else if (repo.stargazers_count === 0) {
    insights.push(ins('neu', 'No stars yet — share in communities to gain visibility'));
  }

  // 2. Forks (max 10)
  const forkScore = Math.round(logScore(repo.forks_count, 10, 5));
  breakdown.forks = { label: 'Forks', value: forkScore, max: 10 };
  if (repo.forks_count >= 20) {
    insights.push(ins('pos', `Good engagement — ${fmt(repo.forks_count)} forks`));
  }

  // 3. Description (max 15)
  let descScore = 0;
  if (repo.description && repo.description.trim().length > 20) {
    descScore = 15;
    insights.push(ins('pos', 'Has a clear, descriptive summary'));
  } else {
    insights.push(ins('neg', 'Add a detailed description to attract contributors'));
  }
  breakdown.description = { label: 'Description', value: descScore, max: 15 };

  // 4. License (max 10)
  let licenseScore = 0;
  if (repo.license) {
    licenseScore = 10;
    insights.push(ins('pos', `Licensed under ${repo.license.spdx_id} — open source friendly`));
  } else {
    insights.push(ins('neg', 'No license — add one to enable community contributions'));
  }
  breakdown.license = { label: 'License', value: licenseScore, max: 10 };

  // 5. Activity / Recency (max 20)
  const daysSince = (Date.now() - new Date(repo.pushed_at).getTime()) / (1000 * 60 * 60 * 24);
  let activityScore = 0;
  if (daysSince <= 7) {
    activityScore = 20;
    insights.push(ins('pos', 'Very active — pushed within the last 7 days'));
  } else if (daysSince <= 30) {
    activityScore = 16;
    insights.push(ins('pos', 'Recently active — updated within the last month'));
  } else if (daysSince <= 90) {
    activityScore = 10;
    insights.push(ins('neu', 'Moderate activity — last push 1–3 months ago'));
  } else if (daysSince <= 365) {
    activityScore = 5;
    insights.push(ins('neu', 'Low activity — last push over 3 months ago'));
  } else {
    activityScore = 0;
    insights.push(ins('neg', 'Project appears inactive — no pushes in over a year'));
  }
  breakdown.activity = { label: 'Activity', value: activityScore, max: 20 };

  // 6. Issues engagement (max 10)
  let issueScore = 5;
  if (repo.open_issues_count > 0 && repo.open_issues_count < 50) {
    issueScore = 10;
    insights.push(ins('pos', `${repo.open_issues_count} open issues — community is engaged`));
  } else if (repo.open_issues_count >= 50) {
    issueScore = 4;
    insights.push(ins('neu', `${repo.open_issues_count} open issues — consider triaging the backlog`));
  }
  breakdown.issues = { label: 'Issues', value: issueScore, max: 10 };

  // 7. Language (max 5)
  let langScore = 0;
  if (repo.language) {
    langScore = 5;
    insights.push(ins('inf', `Primary language: ${repo.language}`));
  }
  breakdown.language = { label: 'Language', value: langScore, max: 5 };

  // 8. Topics (max 5)
  const topicScore = Math.min(5, repo.topics?.length ?? 0);
  breakdown.topics = { label: 'Topics', value: topicScore, max: 5 };
  if ((repo.topics?.length ?? 0) > 0) {
    insights.push(ins('pos', `${repo.topics.length} topics improve discoverability`));
  } else {
    insights.push(ins('neu', 'Add topics to make the repo easier to find'));
  }

  const score = Math.min(
    100,
    Math.round(
      starScore + forkScore + descScore + licenseScore +
      activityScore + issueScore + langScore + topicScore,
    ),
  );

  return { score, grade: toGrade(score), insights, breakdown };
}

// ─── Shared Helpers ────────────────────────────────────────────────────────────

/** Format large numbers: 1200 → "1.2k", 1500000 → "1.5M" */
export function fmt(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `${(n / 1_000).toFixed(1)}k`;
  return String(Math.round(n));
}

/** Human-readable relative time */
export function timeAgo(dateStr: string): string {
  const seconds = (Date.now() - new Date(dateStr).getTime()) / 1000;
  if (seconds < 60)        return 'just now';
  if (seconds < 3_600)     return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86_400)    return `${Math.floor(seconds / 3_600)}h ago`;
  if (seconds < 2_592_000) return `${Math.floor(seconds / 86_400)}d ago`;
  if (seconds < 31_536_000)return `${Math.floor(seconds / 2_592_000)}mo ago`;
  return `${Math.floor(seconds / 31_536_000)}y ago`;
}

/** Sort repos by a given mode */
export function sortRepos(
  repos: GitHubRepo[],
  mode: 'score' | 'stars' | 'forks' | 'updated' | 'name',
): GitHubRepo[] {
  return [...repos].sort((a, b) => {
    switch (mode) {
      case 'score':   return scoreRepo(b).score - scoreRepo(a).score;
      case 'stars':   return b.stargazers_count - a.stargazers_count;
      case 'forks':   return b.forks_count - a.forks_count;
      case 'updated': return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
      case 'name':    return a.name.localeCompare(b.name);
      default:        return 0;
    }
  });
}
