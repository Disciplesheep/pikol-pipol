import { type HTMLAttributes, type ReactNode } from 'react';
import { clsx } from 'clsx';

export function Card({ padded = true, className, children, ...props }:
  HTMLAttributes<HTMLDivElement> & { padded?: boolean }) {
  return (
    <div
      className={clsx(
        'bg-white dark:bg-navy-light rounded-2xl border border-violet-muted/20',
        'dark:border-navy transition-colors',
        padded && 'p-4',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

type BadgeVariant = 'green' | 'amber' | 'red' | 'blue' | 'gray' | 'lime' | 'violet' | 'blush';

const BV: Record<BadgeVariant, string> = {
  green:  'bg-lime-muted text-lime-dark dark:bg-lime-dark/30 dark:text-lime',
  amber:  'bg-blush-muted text-blush-dark dark:bg-blush-dark/30 dark:text-blush',
  red:    'bg-fire-muted text-fire-dark dark:bg-fire-dark/40 dark:text-fire-light',
  blue:   'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  gray:   'bg-gray-100 text-gray-600 dark:bg-navy dark:text-navy-muted',
  lime:   'bg-lime text-navy-dark dark:bg-lime dark:text-navy-dark font-semibold',
  violet: 'bg-violet-muted/10 text-violet dark:bg-violet/20 dark:text-violet-muted',
  blush:  'bg-blush-muted text-earth dark:bg-blush/20 dark:text-blush',
};

const DV: Record<BadgeVariant, string> = {
  green:  'bg-lime-dark',
  amber:  'bg-blush',
  red:    'bg-fire',
  blue:   'bg-blue-500',
  gray:   'bg-navy-muted',
  lime:   'bg-lime',
  violet: 'bg-violet',
  blush:  'bg-blush',
};

export function Badge({ label, variant = 'gray', dot = false }:
  { label: string; variant?: BadgeVariant; dot?: boolean }) {
  return (
    <span className={clsx(
      'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors',
      BV[variant],
    )}>
      {dot && <span className={clsx('w-1.5 h-1.5 rounded-full', DV[variant])}/>}
      {label}
    </span>
  );
}

export function Avatar({ initials, size = 'md', className }:
  { initials: string; size?: 'sm'|'md'|'lg'; className?: string }) {
  const S = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-lg' };
  return (
    <div className={clsx(
      'rounded-full bg-violet text-white font-bold',
      'flex items-center justify-center flex-shrink-0',
      S[size], className,
    )}>
      {initials}
    </div>
  );
}

export function StatCard({ label, value, sub, icon }:
  { label: string; value: string|number; sub?: string; icon?: ReactNode }) {
  return (
    <Card className="flex items-start gap-3">
      {icon && (
        <div className="w-9 h-9 rounded-xl bg-lime/20 dark:bg-lime/10 flex items-center justify-center text-violet dark:text-lime flex-shrink-0">
          {icon}
        </div>
      )}
      <div>
        <p className="text-xs text-earth-light dark:text-navy-muted uppercase tracking-wide">{label}</p>
        <p className="font-display text-2xl font-bold text-navy-dark dark:text-white leading-tight">{value}</p>
        {sub && <p className="text-xs text-earth-muted dark:text-navy-muted mt-0.5">{sub}</p>}
      </div>
    </Card>
  );
}

export function EmptyState({ icon, title, description, action }:
  { icon?: ReactNode; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      {icon && <div className="text-lime mb-4 text-5xl">{icon}</div>}
      <h3 className="font-display text-lg text-navy-dark dark:text-white mb-1">{title}</h3>
      {description && <p className="text-sm text-earth-light dark:text-navy-muted mb-4">{description}</p>}
      {action}
    </div>
  );
}
