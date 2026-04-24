import type { IProductRepository } from '@/core/contracts/IProductRepository';
import type { Product } from '@/core/entities/product';
import { env } from '@/lib/env';
import { mapProduct } from '@/infrastructure/shopify/mappers';
import { productByHandleQuery, featuredProductsQuery } from '@/infrastructure/shopify/queries/productQueries';
import { shopifyFetch } from '@/infrastructure/shopify/shopify.client';

type FeaturedProductsResponse = {
  products: {
    edges: Array<{ node: Parameters<typeof mapProduct>[0] }>;
  };
};

type ProductByHandleResponse = {
  product: Parameters<typeof mapProduct>[0] | null;
};

export class ShopifyProductRepository implements IProductRepository {
  async getFeaturedProducts(): Promise<Product[]> {
    const response = await shopifyFetch<FeaturedProductsResponse>(featuredProductsQuery, {
      country: env.SHOPIFY_DEFAULT_COUNTRY,
      language: env.SHOPIFY_DEFAULT_LANGUAGE,
    });

    return response.products.edges.map(({ node }) => mapProduct(node));
  }

  async getProductByHandle(handle: string): Promise<Product | null> {
    const response = await shopifyFetch<ProductByHandleResponse>(productByHandleQuery, {
      handle,
      country: env.SHOPIFY_DEFAULT_COUNTRY,
      language: env.SHOPIFY_DEFAULT_LANGUAGE,
    });

    return response.product ? mapProduct(response.product) : null;
  }
}
