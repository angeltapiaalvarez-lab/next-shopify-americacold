import type { Product } from '@/core/entities/product';

export interface IProductRepository {
  getFeaturedProducts(): Promise<Product[]>;
  getProductByHandle(handle: string): Promise<Product | null>;
}
