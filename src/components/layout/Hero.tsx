'use client';

import { useState, useCallback, type KeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';
import { parseRepoInput } from '@/lib/utils';
import { cn } from '@/lib/utils';

type Mode = 'profile' | 'repo';

interface HeroProps {
  mode: Mode;
}

const COPY = {
  profile: {
    eyebrow: 'Profile Analyzer',
    headline: 'Grade your GitHub presence',
    sub: 'Enter a username to score the profile, repos, and activity.',
    placeholder: 'GitHub username — e.g. torvalds',
    cta: 'Analyze Profile',
  },
  repo: {
    eyebrow: 'Repository Analyzer',
    headline: 'Score any GitHub repo',
    sub: 'Paste a repo URL or owner/repo to get an instant grade.',
    placeholder: 'owner/repo or full GitHub URL',
    cta: 'Analyze Repo',
  },
};

export default function Hero({ mode }: HeroProps) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const copy = COPY[mode];

  const submit = useCallback(() => {
    setError('');
    const trimmed = value.trim();
    if (!trimmed) { setError('Please enter a value.'); return; }

    if (mode === 'profile') {
      if (trimmed.includes('/')) { setError('Enter a username only, not owner/repo.'); return; }
      router.push(`/profile/${encodeURIComponent(trimmed)}`);
    } else {
      const parsed = parseRepoInput(trimmed);
      if (!parsed) { setError('Use owner/repo format or paste a full GitHub URL.'); return; }
      router.push(`/repo/${parsed.owner}/${parsed.repo}`);
    }
  }, [value, mode, router]);

  const onKey = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => { if (e.key === 'Enter') submit(); },
    [submit],
  );

  return (
    <section className="text-center py-12 pb-8">
      {/* Eyebrow */}
      <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-5">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
        {copy.eyebrow}
      </div>

      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 leading-[1.1] mb-3">
        {copy.headline.split(' ').map((word, i) =>
          i === copy.headline.split(' ').length - 1 ? (
            <em key={i} className="not-italic text-blue-600 dark:text-blue-400"> {word}</em>
          ) : (
            <span key={i}> {word}</span>
          ),
        )}
      </h1>

      <p className="text-gray-500 dark:text-gray-400 text-base max-w-md mx-auto mb-8">
        {copy.sub}
      </p>

      {/* Search */}
      <div className="max-w-lg mx-auto">
        <div
          className={cn(
            'flex items-center bg-white dark:bg-gray-900 border rounded-2xl overflow-hidden transition-all',
            error
              ? 'border-red-300 dark:border-red-700 ring-2 ring-red-100 dark:ring-red-900/40'
              : 'border-gray-200 dark:border-gray-700 focus-within:border-blue-400 dark:focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100 dark:focus-within:ring-blue-900/40',
          )}
        >
          <input
            type="text"
            value={value}
            onChange={(e) => { setValue(e.target.value); setError(''); }}
            onKeyDown={onKey}
            placeholder={copy.placeholder}
            className="flex-1 bg-transparent px-4 py-3.5 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 outline-none"
            autoComplete="off"
            spellCheck={false}
          />
          <button
            onClick={submit}
            className="m-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold transition-colors"
          >
            {copy.cta} →
          </button>
        </div>
        {error && (
          <p className="mt-2 text-sm text-red-500 dark:text-red-400 text-left px-1">{error}</p>
        )}
      </div>
    </section>
  );
}
