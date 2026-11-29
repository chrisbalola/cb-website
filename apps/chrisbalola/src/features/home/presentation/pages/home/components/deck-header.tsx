import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { clientConfig } from '@/core/config/client-config';
import { ThemeToggleButton } from '@/shared/presentation/components/misc/theme-toggle-button';
import portrait from '@/assets/images/christian-balola.jpg';

const navLinkClassName =
  'hover:text-foreground focus-visible:rounded-xs focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent';

export function DeckHeader() {
  const t = useTranslations('home');
  const { links } = clientConfig;
  const elsewhere = [
    { label: t('nav.writing'), href: links.blog },
    { label: t('nav.linkedin'), href: links.linkedin },
    { label: t('nav.x'), href: links.x },
  ];

  return (
    <header className="flex flex-wrap items-end justify-between gap-6">
      <div className="flex items-center gap-[1.125rem]">
        <span className="block size-16 shrink-0 overflow-hidden rounded-full bg-accent">
          <Image src={portrait} alt={t('header.photoAlt')} sizes="64px" priority className="size-full origin-[62%_40%] scale-[1.45] object-cover" />
        </span>
        <div className="flex flex-col gap-1">
          <h1 className="text-[1.625rem] font-extrabold tracking-[-0.03em]">{t('header.name')}</h1>
          <p className="text-[0.9375rem] text-paper-muted">{t('header.lede')}</p>
        </div>
      </div>
      <nav aria-label={t('nav.label')} className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.9375rem] font-semibold text-paper-muted">
        {elsewhere.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={navLinkClassName}>
            {link.label}
          </a>
        ))}
        <a href={`mailto:${links.email}`} className={navLinkClassName}>
          {t('nav.email')}
        </a>
        <ThemeToggleButton />
      </nav>
    </header>
  );
}
