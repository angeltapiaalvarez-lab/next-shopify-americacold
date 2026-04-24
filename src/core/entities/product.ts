export type Money = { amount: string; currencyCode: string };
export type ProductImage = { url: string; altText: string | null };
export type ProductVariant = {
  id: string; title: string; availableForSale: boolean; price: Money;
};

export type ProductMeta = {
  origin?: string;
  flagEmoji?: string;
  intensity?: 1 | 2 | 3;
  milkType?: 'cow' | 'sheep' | 'goat' | 'mixed';
  aging?: 'fresh' | 'semi' | 'cured' | 'extra';
  isBlue?: boolean;
  pairings?: { wines: string[]; fruits: string[]; others: string[] };
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  featuredImage: ProductImage | null;
  priceRange: { minVariantPrice: Money; maxVariantPrice: Money };
  variants: ProductVariant[];
  tags: string[];
  meta?: ProductMeta;
};
