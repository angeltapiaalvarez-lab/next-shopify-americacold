import { GetFeaturedProducts } from '@/application/use-cases/GetFeaturedProducts';
import { productRepository } from '@/lib/repositories';
import { StoreTabs } from '@/components/StoreTabs';
import { HeroBanner } from '@/components/HeroBanner';

export default async function HomePage() {
  const useCase = new GetFeaturedProducts(productRepository);
  const products = await useCase.execute();

  return (
    <>
      <HeroBanner />
      <StoreTabs products={products} />
    </>
  );
}
