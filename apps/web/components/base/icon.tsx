import { cn } from '@/lib/utils';

type IconName =
  | 'spark'
  | 'calendar'
  | 'users'
  | 'activity'
  | 'chat'
  | 'bell'
  | 'shield'
  | 'heart'
  | 'map';

type Props = {
  name: IconName;
  className?: string;
};

function pathFor(name: IconName) {
  switch (name) {
    case 'calendar':
      return 'M4 7h16M7 3v4M17 3v4M6 11h12a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z';
    case 'users':
      return 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M18 8a3 3 0 1 1 0 6';
    case 'activity':
      return 'M3 12h4l3-7 4 14 3-7h4';
    case 'chat':
      return 'M4 5h16v10H8l-4 4V5Z';
    case 'bell':
      return 'M6 9a6 6 0 0 1 12 0c0 7 3 7 3 7H3s3 0 3-7M10 21h4';
    case 'shield':
      return 'M12 3 4 6v6c0 4 3 7 8 9 5-2 8-5 8-9V9l-8-6Z';
    case 'heart':
      return 'M12 20s-7-4.6-9-8.9C1 7.4 3.2 4 6.8 4c2.1 0 3.3 1.1 5.2 3.2C13.9 5.1 15.1 4 17.2 4 20.8 4 23 7.4 21 11.1 19 15.4 12 20 12 20Z';
    case 'map':
      return 'm3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z';
    case 'spark':
    default:
      return 'M12 2 14.6 8.2 21 11l-6.4 2.8L12 20l-2.6-6.2L3 11l6.4-2.8L12 2Z';
  }
}

export function Icon({ name, className }: Props) {
  return (
    <span className={cn('inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d8cbe9] bg-[var(--brand-soft)] text-[#4b1f8c]', className)}>
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={pathFor(name)} />
      </svg>
    </span>
  );
}
