import { useTranslations } from 'next-intl';
import { cn } from '@/shared/presentation/utils/shadcn';
import { Company } from '../ventures';
import { DeckCard, DeckCardLink, deckLabelClassName, deckTitleClassName } from './deck-card';

/** Emigisha's own navy and gold, kept in both themes */
function EmigishaCard({ company }: { company: Company }) {
  const t = useTranslations('home.companies.items.emigisha');

  return (
    <DeckCard href={company.href} className="bg-[#0e2a47] text-[#f4f1ec]">
      <span className={cn('flex justify-between gap-4 text-[#c9d3de]', deckLabelClassName)}>
        <span>{t('legalName')}</span>
        <span>{t('founded')}</span>
      </span>
      <span className="flex flex-col gap-2">
        <span className={cn(deckTitleClassName, 'text-[#f2b33d]')}>{t('name')}</span>
        <span className="max-w-[34ch] text-[0.9375rem] leading-normal text-[#dce3ea]">{t('description')}</span>
      </span>
      {company.href && <DeckCardLink href={company.href} className="text-[#c9d3de]" />}
    </DeckCard>
  );
}

function FormingCard({ company }: { company: Company }) {
  const t = useTranslations('home.companies');

  return (
    <DeckCard dashed>
      <span className={deckLabelClassName}>{t('forming')}</span>
      <span className={cn(deckTitleClassName, 'text-[1.875rem] sm:text-[2.375rem]')}>{t(`items.${company.key}.name`)}</span>
    </DeckCard>
  );
}

export function CompanyCard({ company }: { company: Company }) {
  if (company.status === 'forming') {
    return <FormingCard company={company} />;
  }

  return <EmigishaCard company={company} />;
}
