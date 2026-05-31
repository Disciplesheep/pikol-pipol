import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'lime';
type Size    = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:   Variant;
  size?:      Size;
  isLoading?: boolean;
  fullWidth?: boolean;
}

const V: Record<Variant, string> = {
  // Deep violet — primary CTA
  primary:
    'bg-violet text-white hover:bg-violet-light active:bg-violet-dark ' +
    'dark:bg-violet dark:hover:bg-violet-light shadow-sm',
  // Soft violet tint
  secondary:
    'bg-violet-muted/10 text-violet hover:bg-violet-muted/20 ' +
    'dark:bg-navy-light dark:text-lime dark:hover:bg-navy',
  // Transparent
  ghost:
    'bg-transparent text-violet hover:bg-violet-muted/10 ' +
    'dark:text-lime dark:hover:bg-navy-light/40',
  // Orange-red danger
  danger:
    'bg-fire text-white hover:bg-fire-light active:bg-fire-dark shadow-sm',
  // Neon lime accent — high-energy CTA
  lime:
    'bg-lime text-navy-dark hover:bg-lime-hover active:bg-lime-dark ' +
    'dark:bg-lime dark:text-navy-darker font-semibold shadow-sm glow-lime',
};

const S: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-4 py-2 text-sm rounded-xl',
  lg: 'px-6 py-3 text-base rounded-xl',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', isLoading = false, fullWidth = false,
     className, disabled, children, ...props }, ref) => (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      className={clsx(
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-lime focus-visible:ring-offset-2',
        'dark:focus-visible:ring-offset-navy-deeper',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        V[variant], S[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10"
            stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor"
            d="M4 12a8 8 0 018-8v8H4z"/>
        </svg>
      )}
      {children}
    </button>
  ),
);
Button.displayName = 'Button';
