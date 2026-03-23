import type { Metadata } from 'next';
import Hero from '@/components/layout/Hero';

export const metadata: Metadata = {
  title: 'GitGrade — Grade your GitHub profile',
};

export default function HomePage() {
  return (
    <>
      <Hero mode="profile" />

      {/* Feature cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 pb-4">
        {[
          {
            icon: '⚡',
            title: 'Instant Scoring',
            desc: 'Get a 0–100 score and A–D grade for any public GitHub profile in seconds.',
          },
          {
            icon: '🔍',
            title: 'Deep Analysis',
            desc: 'We analyze followers, stars, activity, bio completeness, and more.',
          },
          {
            icon: '💡',
            title: 'Actionable Insights',
            desc: 'Get specific, human-readable recommendations to improve your score.',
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
