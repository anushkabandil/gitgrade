import type { Metadata } from 'next';
import CompareForm from '@/components/compare/CompareForm';

export const metadata: Metadata = {
  title: 'Compare Profiles — GitGrade',
  description: 'Compare two GitHub profiles side-by-side with scores, stats, and insights.',
};

export default function ComparePage() {
  return (
    <>
      {/* Hero */}
      <section className="text-center py-12 pb-8">
        <div className="inline-flex items-center gap-2 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
          Profile Comparison
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 leading-[1.1] mb-3">
          Who&apos;s the better{' '}
          <em className="not-italic text-purple-600 dark:text-purple-400">developer?</em>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-base max-w-md mx-auto mb-8">
          Enter two GitHub usernames to see a side-by-side score comparison.
        </p>
        <CompareForm />
      </section>
    </>
  );
}
