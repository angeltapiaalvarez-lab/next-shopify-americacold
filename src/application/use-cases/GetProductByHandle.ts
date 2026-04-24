import type { IProductRepository } from '@/core/contracts/IProductRepository';

export class GetProductByHandle {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(handle: string) {
    return this.productRepository.getProductByHandle(handle);
  }
}
