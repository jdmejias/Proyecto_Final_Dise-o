import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  children: ReactNode;
  className?: string;
  variant?: 'brand' | 'success' | 'warning' | 'neutral';
};

const variantStyles = {
  brand: 'badge-brand',
  success: 'badge-success',
  warning: 'bg-amber-100 text-amber-900 border border-amber-200',
  neutral: 'badge-neutral',
};

export function Badge({ children, className, variant = 'neutral' }: Props) {
  return <span className={cn('badge', variantStyles[variant], className)}>{children}</span>;
}
