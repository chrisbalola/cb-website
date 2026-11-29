import { ReactNode } from 'react';
import { cn } from '@/shared/presentation/utils/shadcn';

export function DeckSection({
  id,
  title,
  count,
  gridClassName,
  children,
}: {
  id: string;
  title: string;
  count: string;
  gridClassName: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-6">
      <h2 id={id} className="flex items-baseline gap-3 text-[0.8125rem] font-bold tracking-[0.14em] text-paper-muted uppercase">
        {title}
        <span className="font-semibold tracking-normal normal-case">{count}</span>
      </h2>
      <div className={cn('grid gap-8', gridClassName)}>{children}</div>
    </section>
  );
}
