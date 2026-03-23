import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'md' | 'lg';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

const variantStyles: Record<Variant, string> = {
  primary: 'bg-[var(--brand)] text-white hover:bg-[var(--brand-strong)] shadow-[0_8px_20px_rgba(111,45,189,0.28)]',
  secondary: 'border border-[var(--border-soft)] bg-[var(--brand-soft)] text-[#4b1f8c] hover:bg-[#e7daf8]',
  ghost: 'bg-transparent text-[#4b1f8c] hover:bg-[#f3ecfc]',
  danger: 'bg-[#c23260] text-white hover:bg-[#a1274f]',
};

const sizeStyles: Record<Size, string> = {
  md: 'px-5 py-3 text-[1rem]',
  lg: 'px-7 py-4 text-[1.1rem]',
};

export function Button({ className, variant = 'primary', size = 'md', ...props }: Props) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-2xl font-bold transition disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    />
  );
}
