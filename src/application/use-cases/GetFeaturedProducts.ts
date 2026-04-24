import type { IProductRepository } from '@/core/contracts/IProductRepository';

export class GetFeaturedProducts {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute() {
    return this.productRepository.getFeaturedProducts();
  }
}
