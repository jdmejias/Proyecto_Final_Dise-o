import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'soft' | 'prominent';
};

const variantStyles = {
  default: 'card-modern',
  soft: 'card-modern bg-[#faf9f6]',
  prominent: 'card-modern bg-gradient-to-b from-white to-[#f3eafa] border-[#d4cec4] shadow-lg',
};

export function Card({ children, className, variant = 'default' }: Props) {
  return (
    <article className={cn('p-8 flex flex-col', variantStyles[variant], className)}>
      {children}
    </article>
  );
}
