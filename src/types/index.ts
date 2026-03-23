// ─── GitHub API Response Types ────────────────────────────────────────────────

export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  bio: string | null;
  twitter_username: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  open_issues_count: number;
  language: string | null;
  topics: string[];
  pushed_at: string;
  created_at: string;
  updated_at: string;
  license: { key: string; name: string; spdx_id: string } | null;
  has_wiki: boolean;
  has_pages: boolean;
  archived: boolean;
  disabled: boolean;
  visibility: string;
  default_branch: string;
  owner: {
    login: string;
    avatar_url: string;
  };
}

// ─── Scoring Types ─────────────────────────────────────────────────────────────

export type Grade = 'A' | 'B' | 'C' | 'D';

export type InsightType = 'pos' | 'neg' | 'neu' | 'inf';

export interface Insight {
  type: InsightType;
  message: string;
}

export interface ProfileScore {
  score: number;          // 0–100
  grade: Grade;
  insights: Insight[];
  totalStars: number;
  activeRepos: number;    // repos pushed in last 6 months
  breakdown: ScoreBreakdown;
}

export interface RepoScore {
  score: number;
  grade: Grade;
  insights: Insight[];
  breakdown: ScoreBreakdown;
}

export interface ScoreBreakdown {
  [key: string]: { label: string; value: number; max: number };
}

// ─── API Route Response Types ──────────────────────────────────────────────────

export interface ProfileData {
  user: GitHubUser;
  repos: GitHubRepo[];
  scoring: ProfileScore;
}

export interface RepoData {
  repo: GitHubRepo;
  scoring: RepoScore;
}

export interface CompareData {
  a: ProfileData;
  b: ProfileData;
  winner: string; // login of winner
}

// ─── API Error ─────────────────────────────────────────────────────────────────

export interface ApiError {
  error: string;
  status: number;
}

// ─── Sort / Filter ─────────────────────────────────────────────────────────────

export type RepoSortMode = 'score' | 'stars' | 'forks' | 'updated' | 'name';
