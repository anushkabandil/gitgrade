import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="py-24 text-center animate-rise">
      <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
        <svg className="w-8 h-8 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
        </svg>
      </div>
      <h2 className="text-xl font-extrabold text-gray-900 dark:text-gray-100 mb-2">
        User not found
      </h2>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
        That GitHub username doesn&apos;t exist or is private.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
      >
        ← Try another username
      </Link>
    </div>
  );
}
