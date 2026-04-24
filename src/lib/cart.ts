import { cookies } from 'next/headers';
import { cartRepository } from '@/lib/repositories';

const CART_COOKIE_NAME = 'shopify_cart_id';

export async function getCurrentCart() {
  const cookieStore = await cookies();
  const cartId = cookieStore.get(CART_COOKIE_NAME)?.value;

  if (!cartId) {
    return null;
  }

  return cartRepository.getCart(cartId);
}

export async function ensureCart(lines?: Array<{ merchandiseId: string; quantity: number }>) {
  const cookieStore = await cookies();
  const cartId = cookieStore.get(CART_COOKIE_NAME)?.value;

  if (!cartId) {
    const cart = await cartRepository.createCart(lines);
    cookieStore.set(CART_COOKIE_NAME, cart.id, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    });
    return cart;
  }

  if (!lines?.length) {
    const existingCart = await cartRepository.getCart(cartId);
    if (existingCart) {
      return existingCart;
    }

    const recreatedCart = await cartRepository.createCart();
    cookieStore.set(CART_COOKIE_NAME, recreatedCart.id, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    });
    return recreatedCart;
  }

  return cartRepository.addLines(cartId, lines);
}
