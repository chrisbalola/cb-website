import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { FileText } from 'lucide-react';
import { cn } from '@/shared/presentation/utils/shadcn';
import { Product, ProductKey } from '../ventures';
import { DeckCard, DeckCardLink, deckLabelClassName, deckTitleClassName } from './deck-card';

type ProductTone = {
  card: string;
  body: string;
  meta: string;
  /** Live status dot */
  dot: string;
  /** Strip along the bottom edge */
  band: string;
};

/** Each card wears its product's own colours, in light and dark */
const PRODUCT_TONES: Record<ProductKey, ProductTone> = {
  meneja: {
    card: 'bg-[#201c18] text-[#f7f1e6]',
    body: 'text-[#cfc7ba]',
    meta: 'text-[#b3aa9c]',
    dot: 'bg-accent',
    band: 'bg-accent',
  },
  talatala: {
    card: 'bg-[#1b1917] text-[#f7f1e6]',
    body: 'text-[#cfc7ba]',
    meta: 'text-[#b3aa9c]',
    dot: 'bg-[#ee5a2f]',
    band: 'bg-[#ee5a2f]',
  },
  styleddoc: {
    card: 'bg-[#14151c] text-[#eeedf7]',
    body: 'text-[#c2c1d4]',
    meta: 'text-[#b9b8cc]',
    dot: 'bg-[#8f84ff]',
    band: 'bg-linear-90 from-[#6b5cff] via-[#e365c9] to-[#ffa36c]',
  },
  prettycv: {
    card: 'bg-paper-card text-foreground',
    body: 'text-paper-muted',
    meta: 'text-paper-muted',
    dot: 'bg-[#0e2a47]',
    band: 'bg-[#0e2a47]',
  },
};

function ProductIcon({ product }: { product: Product }) {
  if (!product.icon) {
    return (
      <span className="grid size-12 place-items-center rounded-xl bg-[#0e2a47] text-[#f2b33d]">
        <FileText aria-hidden className="size-6" />
      </span>
    );
  }

  return <Image src={product.icon} alt="" width={48} height={48} className="size-12 rounded-xl ring-1 ring-paper-line/40" />;
}

function ProductStatus({ product, tone }: { product: Product; tone: ProductTone }) {
  const t = useTranslations('home.products.status');
  const isLive = product.status === 'live';

  return (
    <span className={cn('flex items-center gap-[0.45rem]', deckLabelClassName, !isLive && tone.meta)}>
      <span aria-hidden className={cn('size-2 rounded-full', isLive ? tone.dot : 'border-[1.5px] border-current')} />
      {t(product.status)}
    </span>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const t = useTranslations('home.products.items');
  const tone = PRODUCT_TONES[product.key];

  return (
    <DeckCard href={product.href} className={tone.card}>
      <span className="flex items-start justify-between gap-4">
        <ProductIcon product={product} />
        <ProductStatus product={product} tone={tone} />
      </span>
      <span className="flex flex-col gap-2">
        <span className={cn(deckTitleClassName, 'xl:text-4xl')}>{t(`${product.key}.name`)}</span>
        <span className={cn('max-w-[34ch] text-[0.9375rem] leading-normal', tone.body)}>{t(`${product.key}.description`)}</span>
      </span>
      {product.href && <DeckCardLink href={product.href} className={tone.meta} />}
      <span aria-hidden className={cn('absolute inset-x-0 bottom-0 h-1.5', tone.band)} />
    </DeckCard>
  );
}
