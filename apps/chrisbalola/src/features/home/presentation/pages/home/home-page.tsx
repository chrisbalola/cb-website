import { useTranslations } from 'next-intl';
import { companies, products } from './ventures';
import { DeckHeader } from './components/deck-header';
import { DeckSection } from './components/deck-section';
import { ProductCard } from './components/product-card';
import { CompanyCard } from './components/company-card';
import { PersonJsonLd } from './components/person-json-ld';

export function HomePage() {
  const t = useTranslations('home');
  const formingCount = companies.filter((company) => company.status === 'forming').length;

  return (
    <div className="paper-surface min-h-svh">
      <PersonJsonLd />
      <main className="mx-auto flex w-full max-w-[77.5rem] flex-col gap-16 px-5 pt-14 pb-20 sm:px-12">
        <DeckHeader />
        <DeckSection id="products" title={t('products.title')} count={String(products.length)} gridClassName="md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.key} product={product} />
          ))}
        </DeckSection>
        <DeckSection
          id="companies"
          title={t('companies.title')}
          count={t('companies.count', { founded: companies.length - formingCount, forming: formingCount })}
          gridClassName="md:grid-cols-2 lg:grid-cols-3"
        >
          {companies.map((company) => (
            <CompanyCard key={company.key} company={company} />
          ))}
        </DeckSection>
      </main>
    </div>
  );
}
