import { z } from 'zod';

const serverEnvSchema = z.object({
  NEXT_PUBLIC_SITE_NAME: z.string().min(1).default('Tapia Cheese Co.'),
  NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN: z.string().min(1),
  SHOPIFY_STOREFRONT_ACCESS_TOKEN: z.string().min(1),
  SHOPIFY_STOREFRONT_API_VERSION: z.string().min(1).default('2025-10'),
  SHOPIFY_DEFAULT_COUNTRY: z.string().min(2).default('US'),
  SHOPIFY_DEFAULT_LANGUAGE: z.string().min(2).default('EN'),
});

const parsed = serverEnvSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Environment validation failed', parsed.error.flatten().fieldErrors);
}

export const env = parsed.success
  ? parsed.data
  : {
      NEXT_PUBLIC_SITE_NAME: 'Tapia Cheese Co.',
      NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN: '',
      SHOPIFY_STOREFRONT_ACCESS_TOKEN: '',
      SHOPIFY_STOREFRONT_API_VERSION: '2025-10',
      SHOPIFY_DEFAULT_COUNTRY: 'US',
      SHOPIFY_DEFAULT_LANGUAGE: 'EN',
    };

export const isShopifyConfigured = Boolean(
  env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN && env.SHOPIFY_STOREFRONT_ACCESS_TOKEN,
);
