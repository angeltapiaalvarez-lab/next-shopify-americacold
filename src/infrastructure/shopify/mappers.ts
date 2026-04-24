import type { Cart, CartLine } from '@/core/entities/cart';
import type { Product, ProductVariant } from '@/core/entities/product';

type ProductNode = {
  id: string;
  handle: string;
  title: string;
  description: string;
  tags: string[];
  featuredImage: { url: string; altText: string | null } | null;
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string };
    maxVariantPrice: { amount: string; currencyCode: string };
  };
  variants: {
    edges: Array<{
      node: {
        id: string;
        title: string;
        availableForSale: boolean;
        price: { amount: string; currencyCode: string };
      };
    }>;
  };
};

type CartNode = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: { amount: string; currencyCode: string };
    totalAmount: { amount: string; currencyCode: string };
  };
  lines: {
    edges: Array<{
      node: {
        id: string;
        quantity: number;
        cost: { amountPerQuantity: { amount: string; currencyCode: string } };
        merchandise: {
          id: string;
          title: string;
          image: { url: string; altText: string | null } | null;
          product: {
            handle: string;
            title: string;
          };
        };
      };
    }>;
  };
};

export function mapProduct(node: ProductNode): Product {
  const variants: ProductVariant[] = node.variants.edges.map(({ node: variant }) => ({
    id: variant.id,
    title: variant.title,
    availableForSale: variant.availableForSale,
    price: variant.price,
  }));

  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description,
    featuredImage: node.featuredImage,
    priceRange: node.priceRange,
    variants,
    tags: node.tags,
  };
}

export function mapCart(node: CartNode): Cart {
  const lines: CartLine[] = node.lines.edges.map(({ node: line }) => ({
    id: line.id,
    quantity: line.quantity,
    merchandiseId: line.merchandise.id,
    title: line.merchandise.title,
    productHandle: line.merchandise.product.handle,
    productTitle: line.merchandise.product.title,
    image: line.merchandise.image,
    price: line.cost.amountPerQuantity,
  }));

  return {
    id: node.id,
    checkoutUrl: node.checkoutUrl,
    totalQuantity: node.totalQuantity,
    cost: node.cost,
    lines,
  };
}
