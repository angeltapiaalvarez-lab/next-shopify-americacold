import { isShopifyConfigured } from '@/lib/env';
import { ShopifyProductRepository } from '@/infrastructure/shopify/repositories/ShopifyProductRepository';
import { ShopifyCartRepository } from '@/infrastructure/shopify/repositories/ShopifyCartRepository';
import { MockProductRepository } from '@/infrastructure/mock/MockProductRepository';
import { MockCartRepository } from '@/infrastructure/mock/MockCartRepository';

// Cambia automáticamente entre Shopify real y datos mock
// según si las credenciales están configuradas en .env.local
export const productRepository = isShopifyConfigured
  ? new ShopifyProductRepository()
  : new MockProductRepository();

export const cartRepository = isShopifyConfigured
  ? new ShopifyCartRepository()
  : new MockCartRepository();
