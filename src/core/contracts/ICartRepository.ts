import type { Cart } from '@/core/entities/cart';

export interface ICartRepository {
  getCart(cartId: string): Promise<Cart | null>;
  createCart(lines?: Array<{ merchandiseId: string; quantity: number }>): Promise<Cart>;
  addLines(cartId: string, lines: Array<{ merchandiseId: string; quantity: number }>): Promise<Cart>;
  updateLineQuantity(cartId: string, lineId: string, quantity: number): Promise<Cart>;
  removeLines(cartId: string, lineIds: string[]): Promise<Cart>;
}
