import { Card } from '@/components/base/card';
import { Calendar, Users, Heart, Activity } from 'lucide-react';

type Props = {
  label: string;
  value: string;
  helper?: string;
};

export function MetricCard({ label, value, helper }: Props) {
  const IconComponent = label.toLowerCase().includes('agenda')
    ? Calendar
    : label.toLowerCase().includes('contact') || label.toLowerCase().includes('intereses')
      ? Users
      : label.toLowerCase().includes('logro') || label.toLowerCase().includes('notificaci')
        ? Heart
        : Activity;

  return (
    <Card variant="prominent" className="hover:scale-[1.02] transition-transform">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-bold uppercase tracking-wider text-[#5a269c]">{label}</p>
        <div className="p-2 bg-white rounded-xl shadow-sm">
          <IconComponent className="w-6 h-6 text-[#d97706]" />
        </div>
      </div>
      <p className="mt-4 text-[2.5rem] font-black text-[#2b2738] leading-none">{value}</p>
      {helper ? <p className="mt-2 text-[0.95rem] font-medium text-gray-500">{helper}</p> : null}
    </Card>
  );
}
