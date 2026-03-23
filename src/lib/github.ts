/**
 * lib/github.ts
 * Server-side GitHub REST API client.
 * All functions run in Next.js API routes — never called from the browser directly.
 * Uses GITHUB_TOKEN env var if set (raises rate limit from 60 → 5 000 req/hr).
 */

import type { GitHubUser, GitHubRepo } from '@/types';

const BASE = 'https://api.github.com';

// Build request headers — include auth token when available
function buildHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

// Core fetch wrapper — handles 404, rate-limit, and generic errors
async function ghFetch<T>(path: string): Promise<T> {
  const url = path.startsWith('http') ? path : `${BASE}${path}`;

  const res = await fetch(url, {
    headers: buildHeaders(),
    // Next.js fetch cache — revalidate every 5 minutes
    next: { revalidate: 300 },
  });

  if (res.status === 404) {
    throw new Error('not_found');
  }
  if (res.status === 403 || res.status === 429) {
    const remaining = res.headers.get('x-ratelimit-remaining');
    if (remaining === '0') throw new Error('rate_limit');
    throw new Error('forbidden');
  }
  if (!res.ok) {
    throw new Error(`github_error_${res.status}`);
  }

  return res.json() as Promise<T>;
}

// ─── Public API ────────────────────────────────────────────────────────────────

/** Fetch a GitHub user's public profile */
export async function fetchUser(username: string): Promise<GitHubUser> {
  return ghFetch<GitHubUser>(`/users/${encodeURIComponent(username)}`);
}

/**
 * Fetch all public repos for a user (up to 100).
 * Filters out forks by default since they skew scoring.
 */
export async function fetchUserRepos(
  username: string,
  includeForks = false,
): Promise<GitHubRepo[]> {
  const repos = await ghFetch<GitHubRepo[]>(
    `/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated&type=owner`,
  );
  return includeForks ? repos : repos.filter((r) => !r.fork);
}

/** Fetch a single repository */
export async function fetchRepo(owner: string, repo: string): Promise<GitHubRepo> {
  return ghFetch<GitHubRepo>(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
  );
}

/** Fetch profile + repos together (parallel) */
export async function fetchProfileData(
  username: string,
): Promise<{ user: GitHubUser; repos: GitHubRepo[] }> {
  const [user, repos] = await Promise.all([
    fetchUser(username),
    fetchUserRepos(username),
  ]);
  return { user, repos };
}

// ─── Error Helpers ─────────────────────────────────────────────────────────────

export function parseGitHubError(error: unknown): {
  message: string;
  status: number;
} {
  const msg = error instanceof Error ? error.message : 'unknown_error';

  switch (msg) {
    case 'not_found':
      return { message: 'User or repository not found.', status: 404 };
    case 'rate_limit':
      return {
        message:
          'GitHub API rate limit reached. Add a GITHUB_TOKEN env var or wait a minute.',
        status: 429,
      };
    case 'forbidden':
      return { message: 'Access forbidden. Check your GITHUB_TOKEN.', status: 403 };
    default:
      return { message: 'Failed to fetch data from GitHub.', status: 500 };
  }
}
