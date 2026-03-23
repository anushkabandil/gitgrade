'use client';

import { useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { scoreProfile } from '@/lib/scoring';
import { CompareSkeleton, ErrorBox } from '@/components/ui';
import CompareCard from './CompareCard';
import HeadToHead from './HeadToHead';
import type { GitHubUser, GitHubRepo, ProfileScore } from '@/types';

interface ProfileResult {
  user: GitHubUser;
  repos: GitHubRepo[];
  scoring: ProfileScore;
}

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function CompareForm() {
  const [usernameA, setUsernameA] = useState('');
  const [usernameB, setUsernameB] = useState('');
  const [status, setStatus]       = useState<Status>('idle');
  const [errorMsg, setErrorMsg]   = useState('');
  const [results, setResults]     = useState<[ProfileResult, ProfileResult] | null>(null);

  const fetchProfile = useCallback(async (username: string): Promise<ProfileResult> => {
    const res = await fetch(`/api/profile/${encodeURIComponent(username)}`);
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body?.error ?? `Failed to load @${username}`);
    }
    const data = await res.json();
    // scoring is already computed server-side, but re-run for type safety
    const scoring = scoreProfile(data.user, data.repos);
    return { user: data.user, repos: data.repos, scoring };
  }, []);

  const handleCompare = useCallback(async () => {
    const a = usernameA.trim();
    const b = usernameB.trim();

    if (!a || !b) {
      setErrorMsg('Please enter two usernames.');
      return;
    }
    if (a.toLowerCase() === b.toLowerCase()) {
      setErrorMsg('Please enter two different usernames.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');
    setResults(null);

    try {
      const [ra, rb] = await Promise.all([fetchProfile(a), fetchProfile(b)]);
      setResults([ra, rb]);
      setStatus('success');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  }, [usernameA, usernameB, fetchProfile]);

  const onKey = useCallback(
    (e: React.KeyboardEvent) => { if (e.key === 'Enter') handleCompare(); },
    [handleCompare],
  );

  const winner = results
    ? results[0].scoring.score >= results[1].scoring.score
      ? results[0].user.login
      : results[1].user.login
    : null;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Input row */}
      <div className="flex items-center gap-2 mb-3">
        <div className={cn(
          'flex-1 flex items-center bg-white dark:bg-gray-900 border rounded-2xl overflow-hidden transition-all',
          'border-gray-200 dark:border-gray-700 focus-within:border-blue-400 dark:focus-within:border-blue-600',
          'focus-within:ring-2 focus-within:ring-blue-100 dark:focus-within:ring-blue-900/40',
        )}>
          <input
            type="text"
            value={usernameA}
            onChange={(e) => setUsernameA(e.target.value)}
            onKeyDown={onKey}
            placeholder="First username"
            className="flex-1 bg-transparent px-4 py-3 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 outline-none"
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-[11px] font-extrabold text-gray-400 tracking-wide">
          VS
        </div>

        <div className={cn(
          'flex-1 flex items-center bg-white dark:bg-gray-900 border rounded-2xl overflow-hidden transition-all',
          'border-gray-200 dark:border-gray-700 focus-within:border-blue-400 dark:focus-within:border-blue-600',
          'focus-within:ring-2 focus-within:ring-blue-100 dark:focus-within:ring-blue-900/40',
        )}>
          <input
            type="text"
            value={usernameB}
            onChange={(e) => setUsernameB(e.target.value)}
            onKeyDown={onKey}
            placeholder="Second username"
            className="flex-1 bg-transparent px-4 py-3 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 outline-none"
            autoComplete="off"
            spellCheck={false}
          />
        </div>
      </div>

      <button
        onClick={handleCompare}
        disabled={status === 'loading'}
        className="w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 active:bg-purple-800 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors mb-6"
      >
        {status === 'loading' ? 'Comparing…' : 'Compare Profiles →'}
      </button>

      {/* Error */}
      {status === 'error' && <ErrorBox message={errorMsg} />}

      {/* Loading */}
      {status === 'loading' && <CompareSkeleton />}

      {/* Results */}
      {status === 'success' && results && (
        <div className="animate-rise">
          {/* Winner banner */}
          <div className="text-center mb-5">
            <span className="inline-flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-sm font-bold px-4 py-2 rounded-full border border-emerald-200 dark:border-emerald-800">
              🏆 {winner} wins this comparison
            </span>
          </div>

          {/* Side-by-side cards */}
          <div className="grid grid-cols-[1fr_32px_1fr] gap-3 items-start">
            <CompareCard
              user={results[0].user}
              scoring={results[0].scoring}
              isWinner={results[0].user.login === winner}
            />
            <div className="flex items-center justify-center pt-16">
              <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-[10px] font-extrabold text-gray-400">
                VS
              </div>
            </div>
            <CompareCard
              user={results[1].user}
              scoring={results[1].scoring}
              isWinner={results[1].user.login === winner}
            />
          </div>

          {/* Head-to-head bar chart */}
          <HeadToHead
            userA={results[0].user}
            userB={results[1].user}
            scoreA={results[0].scoring}
            scoreB={results[1].scoring}
          />

          {/* Compare again */}
          <div className="mt-4 text-center">
            <button
              onClick={() => { setStatus('idle'); setResults(null); setUsernameA(''); setUsernameB(''); }}
              className="text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors underline underline-offset-2"
            >
              Compare different profiles
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
