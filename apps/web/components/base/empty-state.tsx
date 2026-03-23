import Link from 'next/link';
import { Card } from '@/components/base/card';
import { Icon } from '@/components/base/icon';

type Props = {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
};

export function EmptyState({ title, description, actionHref, actionLabel }: Props) {
  return (
    <Card className="border-dashed text-center" variant="soft">
      <div className="mb-3 flex justify-center">
        <Icon name="spark" />
      </div>
      <h3 className="text-3xl font-black text-[var(--heading)]">{title}</h3>
      <p className="mt-2 text-lg text-[var(--muted)]">{description}</p>
      <p className="mt-2 text-sm text-[#77728e]">Puedes continuar navegando por otros modulos mientras actualizamos esta seccion.</p>
      {actionHref && actionLabel ? (
        <Link href={actionHref} className="btn-primary mt-4 inline-flex">
          {actionLabel}
        </Link>
      ) : null}
    </Card>
  );
}
