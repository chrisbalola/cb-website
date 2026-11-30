import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/shared/presentation/utils/shadcn';
import { containerClassName, eyebrowClassName, focusRingClassName, sectionTitleClassName } from '@/shared/presentation/utils/class-names';
import { Product, products } from '../products';

/** Icon and name share the first line on phones; from 860px each part gets its own column */
const rowClassName =
  'grid grid-cols-[48px_1fr] items-center gap-x-4 gap-y-3 border-t border-border px-2 py-7 min-[860px]:grid-cols-[64px_260px_minmax(0,1fr)_auto] min-[860px]:gap-x-7';

function ProductRow({ product }: { product: Product }) {
  const t = useTranslations('home.products');
  const isLive = product.status === 'live';

  const content = (
    <>
      <Image src={product.icon} alt="" width={64} height={64} className="size-12 rounded-xl min-[860px]:size-16 min-[860px]:rounded-2xl" />
      <h3 className="font-display text-[1.75rem] leading-none font-semibold tracking-[-0.04em] min-[860px]:text-[2.25rem]">
        {t(`items.${product.key}.name`)}
      </h3>
      <p className="col-span-2 max-w-[28rem] text-muted-foreground min-[860px]:col-span-1">{t(`items.${product.key}.description`)}</p>
      <span className="col-span-2 min-[860px]:col-span-1 min-[860px]:justify-self-end">
        {isLive ? (
          <span className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold">
            {t('visit')}
            <ArrowRight aria-hidden className="size-[18px] transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        ) : (
          <span className="inline-flex rounded-full border border-border px-3 py-1 text-sm font-medium text-muted-foreground">
            {t('status.building')}
          </span>
        )}
      </span>
    </>
  );

  if (!product.href) {
    return <div className={rowClassName}>{content}</div>;
  }

  return (
    <a href={product.href} target="_blank" rel="noopener noreferrer" className={cn(rowClassName, 'group', focusRingClassName)}>
      {content}
    </a>
  );
}

export function ProductsSection() {
  const t = useTranslations('home.products');

  return (
    <section id="products" className="scroll-mt-4 py-[clamp(5rem,10vw,8rem)]">
      <div className={containerClassName}>
        <div className="mb-12 flex flex-col gap-4">
          <p className={cn(eyebrowClassName, 'text-muted-foreground')}>{t('eyebrow')}</p>
          <h2 className={sectionTitleClassName}>{t('title')}</h2>
          <p className="max-w-[35rem] text-muted-foreground">{t('intro')}</p>
        </div>
        <div className="flex flex-col border-b border-border">
          {products.map((product) => (
            <ProductRow key={product.key} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
