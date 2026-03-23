import { cn } from '@/lib/utils';

function Bone({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'rounded-lg bg-gray-100 dark:bg-gray-800 animate-pulse',
        className,
      )}
    />
  );
}

export function ProfileSkeleton() {
  return (
    <div className="space-y-4 animate-rise">
      {/* Hero card */}
      <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-7">
        <div className="flex gap-6 items-start">
          <Bone className="w-20 h-20 rounded-2xl flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <Bone className="h-6 w-1/2" />
            <Bone className="h-4 w-1/3" />
            <Bone className="h-4 w-3/4" />
            <Bone className="h-4 w-2/3" />
          </div>
          <Bone className="w-24 h-28 rounded-xl flex-shrink-0" />
        </div>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <Bone key={i} className="h-20 rounded-xl" />
        ))}
      </div>
      {/* Insights */}
      <Bone className="h-56 rounded-xl" />
      {/* Repos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Bone key={i} className="h-36 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

export function RepoSkeleton() {
  return (
    <div className="space-y-4 animate-rise">
      <Bone className="h-52 rounded-2xl" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((i) => <Bone key={i} className="h-20 rounded-xl" />)}
      </div>
      <Bone className="h-64 rounded-xl" />
    </div>
  );
}

export function CompareSkeleton() {
  return (
    <div className="space-y-4 animate-rise">
      <div className="grid grid-cols-[1fr_40px_1fr] gap-3">
        <Bone className="h-96 rounded-2xl" />
        <div />
        <Bone className="h-96 rounded-2xl" />
      </div>
      <Bone className="h-52 rounded-xl" />
    </div>
  );
}
