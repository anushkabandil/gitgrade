import { type ClassValue, clsx } from 'clsx';
import type { Grade, InsightType } from '@/types';

/** Merge Tailwind class names safely */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Tailwind color classes per grade */
export function gradeColors(grade: Grade) {
  const map: Record<Grade, { text: string; bg: string; border: string; ring: string }> = {
    A: {
      text:   'text-emerald-600 dark:text-emerald-400',
      bg:     'bg-emerald-50 dark:bg-emerald-950/40',
      border: 'border-emerald-200 dark:border-emerald-800',
      ring:   'stroke-emerald-500',
    },
    B: {
      text:   'text-blue-600 dark:text-blue-400',
      bg:     'bg-blue-50 dark:bg-blue-950/40',
      border: 'border-blue-200 dark:border-blue-800',
      ring:   'stroke-blue-500',
    },
    C: {
      text:   'text-amber-600 dark:text-amber-400',
      bg:     'bg-amber-50 dark:bg-amber-950/40',
      border: 'border-amber-200 dark:border-amber-800',
      ring:   'stroke-amber-500',
    },
    D: {
      text:   'text-red-600 dark:text-red-400',
      bg:     'bg-red-50 dark:bg-red-950/40',
      border: 'border-red-200 dark:border-red-800',
      ring:   'stroke-red-500',
    },
  };
  return map[grade];
}

/** Tailwind color classes per insight type */
export function insightColors(type: InsightType) {
  const map: Record<InsightType, { bg: string; text: string; icon: string }> = {
    pos: {
      bg:   'bg-emerald-50 dark:bg-emerald-950/40',
      text: 'text-emerald-700 dark:text-emerald-300',
      icon: 'text-emerald-500',
    },
    neg: {
      bg:   'bg-red-50 dark:bg-red-950/40',
      text: 'text-red-700 dark:text-red-300',
      icon: 'text-red-500',
    },
    neu: {
      bg:   'bg-amber-50 dark:bg-amber-950/40',
      text: 'text-amber-700 dark:text-amber-300',
      icon: 'text-amber-500',
    },
    inf: {
      bg:   'bg-blue-50 dark:bg-blue-950/40',
      text: 'text-blue-700 dark:text-blue-300',
      icon: 'text-blue-500',
    },
  };
  return map[type];
}

/** Language → color dot map */
export const LANG_COLORS: Record<string, string> = {
  JavaScript:  '#f1e05a',
  TypeScript:  '#3178c6',
  Python:      '#3572A5',
  Java:        '#b07219',
  'C++':       '#f34b7d',
  'C#':        '#178600',
  C:           '#555555',
  Go:          '#00ADD8',
  Rust:        '#dea584',
  Ruby:        '#701516',
  PHP:         '#4F5D95',
  Swift:       '#FA7343',
  Kotlin:      '#A97BFF',
  Dart:        '#00B4AB',
  Vue:         '#41b883',
  Svelte:      '#ff3e00',
  HTML:        '#e34c26',
  CSS:         '#563d7c',
  Shell:       '#89e051',
  Lua:         '#000080',
  Haskell:     '#5e5086',
  R:           '#198CE7',
  Scala:       '#c22d40',
  Elixir:      '#6e4a7e',
};

export function langColor(lang: string | null): string {
  if (!lang) return '#888780';
  return LANG_COLORS[lang] ?? '#888780';
}

/** Parse a GitHub repo URL or "owner/repo" string */
export function parseRepoInput(input: string): { owner: string; repo: string } | null {
  const trimmed = input.trim();

  // Full URL: https://github.com/owner/repo
  const urlMatch = trimmed.match(/github\.com\/([^/\s]+)\/([^/\s?#]+)/);
  if (urlMatch) {
    return { owner: urlMatch[1], repo: urlMatch[2].replace(/\.git$/, '') };
  }

  // Short form: owner/repo
  const parts = trimmed.split('/');
  if (parts.length === 2 && parts[0] && parts[1]) {
    return { owner: parts[0], repo: parts[1] };
  }

  return null;
}

/** Export a JSON report and trigger browser download */
export function downloadReport(data: unknown, filename: string) {
  const json = JSON.stringify(
    { generated: new Date().toISOString(), tool: 'GitGrade', data },
    null,
    2,
  );
  const blob = new Blob([json], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
