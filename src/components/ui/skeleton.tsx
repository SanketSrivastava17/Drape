/** Grey placeholder shown while content loads. Size it with className. */
export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`animate-pulse rounded-tag bg-thread ${className}`}
    />
  );
}
