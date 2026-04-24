import type { ICartRepository } from '@/core/contracts/ICartRepository';
import type { Cart } from '@/core/entities/cart';
import { env } from '@/lib/env';
import { mapCart } from '@/infrastructure/shopify/mappers';
import {
  addCartLinesMutation,
  createCartMutation,
  getCartQuery,
  removeCartLinesMutation,
  updateCartLinesMutation,
} from '@/infrastructure/shopify/queries/cartQueries';
import { shopifyFetch } from '@/infrastructure/shopify/shopify.client';

type CartPayload = {
  cart: Parameters<typeof mapCart>[0] | null;
};

type CartMutationPayload = {
  cart: Parameters<typeof mapCart>[0] | null;
  userErrors: Array<{ message: string }>;
};

function throwOnUserErrors(errors: Array<{ message: string }>) {
  if (errors.length) {
    throw new Error(errors.map((x) => x.message).join(', '));
  }
}

export class ShopifyCartRepository implements ICartRepository {
  async getCart(cartId: string): Promise<Cart | null> {
    const response = await shopifyFetch<CartPayload>(getCartQuery, {
      cartId,
      country: env.SHOPIFY_DEFAULT_COUNTRY,
      language: env.SHOPIFY_DEFAULT_LANGUAGE,
    });

    return response.cart ? mapCart(response.cart) : null;
  }

  async createCart(lines: Array<{ merchandiseId: string; quantity: number }> = []): Promise<Cart> {
    const response = await shopifyFetch<{ cartCreate: CartMutationPayload }>(createCartMutation, {
      input: { lines },
      country: env.SHOPIFY_DEFAULT_COUNTRY,
      language: env.SHOPIFY_DEFAULT_LANGUAGE,
    });

    throwOnUserErrors(response.cartCreate.userErrors);

    if (!response.cartCreate.cart) {
      throw new Error('Shopify did not create the cart.');
    }

    return mapCart(response.cartCreate.cart);
  }

  async addLines(cartId: string, lines: Array<{ merchandiseId: string; quantity: number }>): Promise<Cart> {
    const response = await shopifyFetch<{ cartLinesAdd: CartMutationPayload }>(addCartLinesMutation, {
      cartId,
      lines,
      country: env.SHOPIFY_DEFAULT_COUNTRY,
      language: env.SHOPIFY_DEFAULT_LANGUAGE,
    });

    throwOnUserErrors(response.cartLinesAdd.userErrors);

    if (!response.cartLinesAdd.cart) {
      throw new Error('Shopify did not return the updated cart.');
    }

    return mapCart(response.cartLinesAdd.cart);
  }

  async updateLineQuantity(cartId: string, lineId: string, quantity: number): Promise<Cart> {
    const response = await shopifyFetch<{ cartLinesUpdate: CartMutationPayload }>(updateCartLinesMutation, {
      cartId,
      lines: [{ id: lineId, quantity }],
      country: env.SHOPIFY_DEFAULT_COUNTRY,
      language: env.SHOPIFY_DEFAULT_LANGUAGE,
    });

    throwOnUserErrors(response.cartLinesUpdate.userErrors);

    if (!response.cartLinesUpdate.cart) {
      throw new Error('Shopify did not return the updated cart.');
    }

    return mapCart(response.cartLinesUpdate.cart);
  }

  async removeLines(cartId: string, lineIds: string[]): Promise<Cart> {
    const response = await shopifyFetch<{ cartLinesRemove: CartMutationPayload }>(removeCartLinesMutation, {
      cartId,
      lineIds,
      country: env.SHOPIFY_DEFAULT_COUNTRY,
      language: env.SHOPIFY_DEFAULT_LANGUAGE,
    });

    throwOnUserErrors(response.cartLinesRemove.userErrors);

    if (!response.cartLinesRemove.cart) {
      throw new Error('Shopify did not return the updated cart.');
    }

    return mapCart(response.cartLinesRemove.cart);
  }
}
