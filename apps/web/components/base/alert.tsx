import { cn } from '@/lib/utils';

type Props = {
  title: string;
  description: string;
  variant?: 'info' | 'warning' | 'error';
};

const styles = {
  info: 'border-[#d6c7ec] bg-[#f7f2ff] text-[#3f325e]',
  warning: 'border-amber-200 bg-[var(--accent-soft)] text-[#5a4309]',
  error: 'border-rose-200 bg-rose-50 text-rose-900',
};

export function Alert({ title, description, variant = 'info' }: Props) {
  return (
    <div className={cn('rounded-2xl border px-4 py-3.5', styles[variant])}>
      <p className="text-[1rem] font-bold">{title}</p>
      <p className="mt-1 text-[0.98rem]">{description}</p>
    </div>
  );
}
