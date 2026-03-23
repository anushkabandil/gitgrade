import type { Metadata } from 'next';
import Hero from '@/components/layout/Hero';

export const metadata: Metadata = {
  title: 'Repository Analyzer — GitGrade',
  description: 'Score and grade any public GitHub repository instantly.',
};

export default function RepoPage() {
  return (
    <>
      <Hero mode="repo" />

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 pb-4">
        {[
          {
            icon: '⭐',
            title: 'Stars & Forks',
            desc: 'We weigh community engagement — stars, forks, and open issues.',
          },
          {
            icon: '📋',
            title: 'Documentation',
            desc: 'Description quality, license presence, and topic tags are scored.',
          },
          {
            icon: '🕐',
            title: 'Maintenance',
            desc: 'How recently the repo was pushed to reflects its health and activity.',
          },
        ].map(({ icon, title, desc }) => (
          <div
            key={title}
            className="rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5"
          >
            <div className="text-2xl mb-3">{icon}</div>
            <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-1.5">{title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
          </div>
        ))}
      </section>
    </>
  );
}
