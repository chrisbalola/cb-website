import type { StaticImageData } from 'next/image';
import { clientConfig } from '@/core/config/client-config';
import menejaIcon from '@/assets/images/products/meneja.png';
import styleddocIcon from '@/assets/images/products/styleddoc.png';
import talatalaIcon from '@/assets/images/products/talatala.png';

export type ProductStatus = 'live' | 'building';

/** Key of the product under `home.products.items` in the translations */
export type ProductKey = 'meneja' | 'talatala' | 'styleddoc' | 'prettycv';

export type Product = {
  key: ProductKey;
  status: ProductStatus;
  /** The app's own icon, from its repo. Without one the card shows a document glyph */
  icon?: StaticImageData;
  href?: string;
};

export type CompanyStatus = 'founded' | 'forming';

/** Key of the company under `home.companies.items` in the translations */
export type CompanyKey = 'emigisha' | 'agribusiness' | 'realEstate';

export type Company = {
  key: CompanyKey;
  status: CompanyStatus;
  href?: string;
};

const { links } = clientConfig;

/** PrettyCV is left out until it launches; adding it back is one entry here (its copy and colours are kept) */
export const products: Product[] = [
  { key: 'meneja', status: 'live', icon: menejaIcon, href: links.meneja },
  { key: 'talatala', status: 'live', icon: talatalaIcon, href: links.talatala },
  { key: 'styleddoc', status: 'building', icon: styleddocIcon, href: links.styleddoc },
];

export const companies: Company[] = [
  { key: 'emigisha', status: 'founded', href: links.emigisha },
  { key: 'agribusiness', status: 'forming' },
  { key: 'realEstate', status: 'forming' },
];
