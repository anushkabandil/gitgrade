import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="py-24 text-center animate-rise">
      <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
        <svg className="w-8 h-8 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
          <line x1="9" y1="14" x2="15" y2="14"/>
        </svg>
      </div>
      <h2 className="text-xl font-extrabold text-gray-900 dark:text-gray-100 mb-2">
        Repository not found
      </h2>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
        That repository doesn&apos;t exist or is private.
      </p>
      <Link
        href="/repo"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
      >
        ← Try another repo
      </Link>
    </div>
  );
}
