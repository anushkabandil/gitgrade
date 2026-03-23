import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  accent?: boolean;
  className?: string;
}

export default function StatCard({ label, value, sub, accent, className }: StatCardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-4',
        accent && 'border-blue-100 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-950/20',
        className,
      )}
    >
      <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1.5">
        {label}
      </p>
      <p className="text-2xl font-bold font-mono leading-none text-gray-900 dark:text-gray-100">
        {value}
      </p>
      {sub && (
        <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-1">{sub}</p>
      )}
    </div>
  );
}
