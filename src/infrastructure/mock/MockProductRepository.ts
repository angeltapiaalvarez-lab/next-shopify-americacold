import type { IProductRepository } from '@/core/contracts/IProductRepository';
import type { Product } from '@/core/entities/product';

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'mock-1', handle: 'manchego-gran-reserva',
    title: 'Manchego Gran Reserva',
    description: 'Queso de oveja D.O.P. madurado 12 meses en bodega. Corteza natural cepillada, pasta firme color marfil con cristales de calcio. Notas de mantequilla tostada, frutos secos y un retrogusto largo y complejo.',
    featuredImage: { url: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a318?w=600&auto=format&fit=crop', altText: 'Manchego Gran Reserva' },
    priceRange: { minVariantPrice: { amount: '18.99', currencyCode: 'USD' }, maxVariantPrice: { amount: '34.99', currencyCode: 'USD' } },
    variants: [
      { id: 'v-1a', title: '250 g', availableForSale: true, price: { amount: '18.99', currencyCode: 'USD' } },
      { id: 'v-1b', title: '500 g', availableForSale: true, price: { amount: '34.99', currencyCode: 'USD' } },
    ],
    tags: ['oveja', 'curado', 'españa', 'dop'],
    meta: { origin: 'La Mancha, España', flagEmoji: '🇪🇸', intensity: 3, milkType: 'sheep', aging: 'extra', pairings: { wines: ['Rioja Tempranillo', 'Ribera del Duero'], fruits: ['Membrillo', 'Higos secos'], others: ['Almendras', 'Jamón Ibérico'] } },
  },
  {
    id: 'mock-2', handle: 'brie-de-meaux-aop',
    title: 'Brie de Meaux AOP',
    description: 'El rey de los quesos franceses. Elaborado con leche cruda de vaca, corteza blanca aterciopelada y corazón cremoso que fluye a temperatura ambiente. Sabor delicado a champiñones, crema y hierba fresca.',
    featuredImage: { url: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=600&auto=format&fit=crop', altText: 'Brie de Meaux AOP' },
    priceRange: { minVariantPrice: { amount: '14.50', currencyCode: 'USD' }, maxVariantPrice: { amount: '14.50', currencyCode: 'USD' } },
    variants: [{ id: 'v-2a', title: '200 g', availableForSale: true, price: { amount: '14.50', currencyCode: 'USD' } }],
    tags: ['vaca', 'fresco', 'francia', 'aop'],
    meta: { origin: 'Île-de-France, Francia', flagEmoji: '🇫🇷', intensity: 1, milkType: 'cow', aging: 'fresh', pairings: { wines: ['Champagne Brut', 'Chablis'], fruits: ['Peras Williams', 'Uvas blancas'], others: ['Baguette', 'Nueces', 'Miel de acacia'] } },
  },
  {
    id: 'mock-3', handle: 'gorgonzola-dolce-dop',
    title: 'Gorgonzola Dolce DOP',
    description: 'Queso azul italiano de pasta cremosa y untuosa. Elaborado con leche pasteurizada de vaca, su color marfil está surcado de venas azul-verdosas. Sabor suave y dulce con un toque picante característico.',
    featuredImage: { url: 'https://images.unsplash.com/photo-1559561853-08451507cbe7?w=600&auto=format&fit=crop', altText: 'Gorgonzola Dolce DOP' },
    priceRange: { minVariantPrice: { amount: '16.75', currencyCode: 'USD' }, maxVariantPrice: { amount: '16.75', currencyCode: 'USD' } },
    variants: [{ id: 'v-3a', title: '200 g', availableForSale: true, price: { amount: '16.75', currencyCode: 'USD' } }],
    tags: ['vaca', 'azul', 'italia', 'dop'],
    meta: { origin: 'Lombardía, Italia', flagEmoji: '🇮🇹', intensity: 2, milkType: 'cow', aging: 'semi', isBlue: true, pairings: { wines: ['Barolo', 'Moscato d\'Asti'], fruits: ['Higos frescos', 'Peras'], others: ['Miel trufa', 'Nueces pecanas'] } },
  },
  {
    id: 'mock-4', handle: 'cheddar-artesanal-18m',
    title: 'Cheddar Artesanal 18 Meses',
    description: 'Elaborado a mano en Somerset, Inglaterra. Madurado 18 meses en cueva natural. Textura firme y quebradiza con cristales de calcio visibles. Sabor intenso, picante y terroso con matices de nuez tostada.',
    featuredImage: { url: 'https://images.unsplash.com/photo-1618164435735-413d3b066c9a?w=600&auto=format&fit=crop', altText: 'Cheddar Artesanal' },
    priceRange: { minVariantPrice: { amount: '12.99', currencyCode: 'USD' }, maxVariantPrice: { amount: '22.99', currencyCode: 'USD' } },
    variants: [
      { id: 'v-4a', title: '200 g', availableForSale: true, price: { amount: '12.99', currencyCode: 'USD' } },
      { id: 'v-4b', title: '500 g', availableForSale: true, price: { amount: '22.99', currencyCode: 'USD' } },
    ],
    tags: ['vaca', 'curado', 'reino-unido'],
    meta: { origin: 'Somerset, Reino Unido', flagEmoji: '🇬🇧', intensity: 3, milkType: 'cow', aging: 'extra', pairings: { wines: ['IPA Artesanal', 'Pinot Noir'], fruits: ['Manzanas Granny Smith', 'Chutney de mango'], others: ['Mostaza antigua', 'Pan de centeno'] } },
  },
  {
    id: 'mock-5', handle: 'comte-reserve-24m',
    title: 'Comté Réserve 24 Meses',
    description: 'La joya de los Alpes franceses. Madurado 24 meses en las cuevas de Fort Saint-Antoine. Pasta dura color dorado con pequeños ojos. Aromas de vainilla, frutos secos y flores alpinas. Extraordinaria complejidad.',
    featuredImage: { url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop', altText: 'Comté Réserve 24 Meses' },
    priceRange: { minVariantPrice: { amount: '22.50', currencyCode: 'USD' }, maxVariantPrice: { amount: '22.50', currencyCode: 'USD' } },
    variants: [{ id: 'v-5a', title: '250 g', availableForSale: true, price: { amount: '22.50', currencyCode: 'USD' } }],
    tags: ['vaca', 'extra-curado', 'francia', 'aop'],
    meta: { origin: 'Franco-Condado, Francia', flagEmoji: '🇫🇷', intensity: 3, milkType: 'cow', aging: 'extra', pairings: { wines: ['Chardonnay de Borgoña', 'Vin Jaune'], fruits: ['Nueces', 'Dátiles Medjool'], others: ['Charcutería selecta', 'Trufa negra'] } },
  },
  {
    id: 'mock-6', handle: 'chevre-frais-cabra',
    title: 'Chèvre Frais de Cabra',
    description: 'Queso fresco de cabra de la región del Loire. Textura cremosa y suave, ligeramente ácido con notas cítricas y herbáceas. Ideal para untar o desmenuzar sobre ensaladas. Elaborado con leche cruda de cabra alpina.',
    featuredImage: { url: 'https://images.unsplash.com/photo-1596649299486-4cdea56fd59d?w=600&auto=format&fit=crop', altText: 'Chèvre Frais de Cabra' },
    priceRange: { minVariantPrice: { amount: '9.99', currencyCode: 'USD' }, maxVariantPrice: { amount: '9.99', currencyCode: 'USD' } },
    variants: [{ id: 'v-6a', title: '150 g', availableForSale: true, price: { amount: '9.99', currencyCode: 'USD' } }],
    tags: ['cabra', 'fresco', 'francia'],
    meta: { origin: 'Valle del Loire, Francia', flagEmoji: '🇫🇷', intensity: 1, milkType: 'goat', aging: 'fresh', pairings: { wines: ['Sancerre', 'Sauvignon Blanc Marlborough'], fruits: ['Frutos rojos', 'Frambuesas'], others: ['Hierbas provenzales', 'Aceite de oliva', 'Pan de nuez'] } },
  },
  {
    id: 'mock-7', handle: 'roquefort-societe-aop',
    title: 'Roquefort Société AOP',
    description: 'El más noble de los quesos azules. Elaborado con leche cruda de oveja Lacaune y madurado en las cuevas naturales de Cambalou. Pasta cremosa surcada de venas azul-verdes, sabor potente, salino y complejo.',
    featuredImage: { url: 'https://images.unsplash.com/photo-1589881133595-a3c085cb731d?w=600&auto=format&fit=crop', altText: 'Roquefort Société AOP' },
    priceRange: { minVariantPrice: { amount: '19.99', currencyCode: 'USD' }, maxVariantPrice: { amount: '19.99', currencyCode: 'USD' } },
    variants: [{ id: 'v-7a', title: '150 g', availableForSale: true, price: { amount: '19.99', currencyCode: 'USD' } }],
    tags: ['oveja', 'azul', 'curado', 'francia', 'aop'],
    meta: { origin: 'Aveyron, Francia', flagEmoji: '🇫🇷', intensity: 3, milkType: 'sheep', aging: 'cured', isBlue: true, pairings: { wines: ['Sauternes', 'Banyuls', 'Oporto Tawny'], fruits: ['Peras Conference', 'Uvas moscatel'], others: ['Miel de acacia', 'Nueces caramelizadas', 'Pan de pasas'] } },
  },
  {
    id: 'mock-8', handle: 'gouda-ahumado-artesanal',
    title: 'Gouda Ahumado Artesanal',
    description: 'Gouda neerlandés ahumado sobre madera de aliso durante 6 horas. Corteza caoba oscura y pasta semidura de color crema. Equilibrio perfecto entre el dulzor caramelizado del Gouda y las notas ahumadas de la madera.',
    featuredImage: { url: 'https://images.unsplash.com/photo-1597528380307-a58db80b5ff2?w=600&auto=format&fit=crop', altText: 'Gouda Ahumado Artesanal' },
    priceRange: { minVariantPrice: { amount: '13.50', currencyCode: 'USD' }, maxVariantPrice: { amount: '13.50', currencyCode: 'USD' } },
    variants: [{ id: 'v-8a', title: '250 g', availableForSale: true, price: { amount: '13.50', currencyCode: 'USD' } }],
    tags: ['vaca', 'semi-curado', 'holanda'],
    meta: { origin: 'Noord-Holland, Países Bajos', flagEmoji: '🇳🇱', intensity: 2, milkType: 'cow', aging: 'semi', pairings: { wines: ['Cerveza Amber Ale', 'Riesling Alsaciano'], fruits: ['Manzanas Fuji', 'Chutney de cebolla'], others: ['Jamón serrano', 'Aceitunas negras', 'Crackers de centeno'] } },
  },
];

export class MockProductRepository implements IProductRepository {
  async getFeaturedProducts(): Promise<Product[]> { return MOCK_PRODUCTS; }
  async getProductByHandle(handle: string): Promise<Product | null> {
    return MOCK_PRODUCTS.find((p) => p.handle === handle) ?? null;
  }
}
