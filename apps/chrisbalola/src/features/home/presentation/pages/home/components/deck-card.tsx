import { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/shared/presentation/utils/shadcn';

const cardClassName =
  'relative flex min-h-64 flex-col gap-6 overflow-hidden rounded-2xl px-6 py-6 sm:px-[1.875rem] sm:py-7 xl:aspect-[7/5] xl:min-h-0';

/** In dark the shadow cannot separate a dark card from the felt, so a faint light edge does */
const raisedClassName =
  'shadow-[0_1px_2px_rgba(60,40,20,0.08),0_22px_50px_-16px_rgba(60,40,20,0.3)] dark:shadow-[0_0_0_1px_rgba(255,236,210,0.09),0_24px_50px_-18px_rgba(0,0,0,0.65)]';

const linkedClassName =
  'transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-1.5 hover:-rotate-[0.5deg] hover:shadow-[0_1px_2px_rgba(60,40,20,0.08),0_34px_64px_-18px_rgba(60,40,20,0.38)] dark:hover:shadow-[0_0_0_1px_rgba(255,236,210,0.14),0_34px_64px_-18px_rgba(0,0,0,0.7)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent';

const dashedClassName = 'border-[1.5px] border-dashed border-paper-line text-paper-muted';

/** A calling card: raised, and lifting on hover only when it links somewhere; dashed when the venture is still forming */
export function DeckCard({
  href,
  dashed = false,
  className,
  children,
}: {
  href?: string;
  dashed?: boolean;
  className?: string;
  children: ReactNode;
}) {
  if (dashed) {
    return <div className={cn(cardClassName, dashedClassName, className)}>{children}</div>;
  }

  if (!href) {
    return <div className={cn(cardClassName, raisedClassName, className)}>{children}</div>;
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn(cardClassName, raisedClassName, linkedClassName, className)}>
      {children}
    </a>
  );
}

/** Host name of a link from env config; a value without a scheme is shown as given instead of failing the page */
function hostOf(href: string) {
  try {
    return new URL(href).host;
  } catch {
    return href.replace(/^[a-z]+:\/\//i, '').split('/')[0];
  }
}

/** The card's destination as a short host name, such as about.meneja.app */
export function DeckCardLink({ href, className }: { href: string; className?: string }) {
  return (
    <span className={cn('mt-auto flex items-center gap-1 text-[0.8125rem]', className)}>
      {hostOf(href)}
      <ArrowUpRight aria-hidden className="size-3.5" />
    </span>
  );
}

export const deckLabelClassName = 'text-xs font-bold tracking-[0.12em] uppercase';

export const deckTitleClassName = 'text-[2.25rem] leading-none sm:text-[2.75rem] font-extrabold tracking-[-0.04em]';
