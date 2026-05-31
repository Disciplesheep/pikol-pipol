import { clsx } from 'clsx';

// ── Base shimmer ─────────────────────────────────────────────────────────────
function Shimmer({ className }: { className?: string }) {
  return (
    <div className={clsx(
      'bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100',
      'bg-[length:200%_100%] animate-[shimmer_1.4s_ease-in-out_infinite]',
      'rounded-lg',
      className,
    )}/>
  );
}

// ── Skeleton text lines ──────────────────────────────────────────────────────
export function Skeleton({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div className={clsx('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Shimmer key={i} className={'h-4 ' + (i === lines - 1 ? 'w-2/3' : 'w-full')}/>
      ))}
    </div>
  );
}

// ── Skeleton card ────────────────────────────────────────────────────────────
export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={clsx('bg-white rounded-2xl border border-violet-muted/20 shadow-sm p-4 space-y-3', className)}>
      <div className="flex items-center gap-3">
        <Shimmer className="w-10 h-10 rounded-full flex-shrink-0"/>
        <div className="flex-1 space-y-2">
          <Shimmer className="h-3 w-32"/>
          <Shimmer className="h-3 w-20"/>
        </div>
      </div>
      <Shimmer className="h-4 w-full"/>
      <Shimmer className="h-4 w-4/5"/>
    </div>
  );
}

// ── Skeleton stat card ───────────────────────────────────────────────────────
export function SkeletonStatCard({ className }: { className?: string }) {
  return (
    <div className={clsx('bg-white rounded-2xl border border-violet-muted/20 shadow-sm p-4', className)}>
      <Shimmer className="h-3 w-16 mb-2"/>
      <Shimmer className="h-8 w-20 mb-1"/>
      <Shimmer className="h-3 w-12"/>
    </div>
  );
}

// ── Skeleton match card ──────────────────────────────────────────────────────
export function SkeletonMatchCard({ className }: { className?: string }) {
  return (
    <div className={clsx('bg-white rounded-2xl border border-violet-muted/20 shadow-sm p-4 space-y-3', className)}>
      <div className="flex justify-between">
        <Shimmer className="h-5 w-16 rounded-full"/>
        <Shimmer className="h-5 w-16 rounded-full"/>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1 flex items-center gap-2">
          <Shimmer className="w-8 h-8 rounded-full"/>
          <Shimmer className="h-4 w-24"/>
        </div>
        <Shimmer className="h-6 w-12"/>
        <div className="flex-1 flex items-center justify-end gap-2">
          <Shimmer className="h-4 w-24"/>
          <Shimmer className="w-8 h-8 rounded-full"/>
        </div>
      </div>
      <div className="flex gap-4 pt-2 border-t border-gray-100">
        <Shimmer className="h-3 w-28"/>
        <Shimmer className="h-3 w-36"/>
      </div>
    </div>
  );
}

// ── Skeleton list ────────────────────────────────────────────────────────────
export function SkeletonList({ count = 3, type = 'card' }: { count?: number; type?: 'card' | 'match' | 'stat' }) {
  const Component = type === 'match' ? SkeletonMatchCard
                  : type === 'stat'  ? SkeletonStatCard
                  : SkeletonCard;
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => <Component key={i}/>)}
    </div>
  );
}
