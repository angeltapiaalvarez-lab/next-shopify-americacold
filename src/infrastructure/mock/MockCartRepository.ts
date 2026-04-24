import type { ICartRepository } from '@/core/contracts/ICartRepository';
import type { Cart } from '@/core/entities/cart';

// In-memory store — sobrevive solo durante la sesión del servidor de desarrollo
const carts = new Map<string, Cart>();

function generateId() {
  return `mock-cart-${Math.random().toString(36).slice(2, 10)}`;
}

function recalculate(cart: Cart): Cart {
  const subtotal = cart.lines
    .reduce((sum, l) => sum + parseFloat(l.price.amount) * l.quantity, 0)
    .toFixed(2);

  return {
    ...cart,
    totalQuantity: cart.lines.reduce((sum, l) => sum + l.quantity, 0),
    cost: {
      subtotalAmount: { amount: subtotal, currencyCode: 'USD' },
      totalAmount: { amount: subtotal, currencyCode: 'USD' },
    },
  };
}

export class MockCartRepository implements ICartRepository {
  async getCart(cartId: string): Promise<Cart | null> {
    return carts.get(cartId) ?? null;
  }

  async createCart(lines?: Array<{ merchandiseId: string; quantity: number }>): Promise<Cart> {
    const id = generateId();
    const cart: Cart = recalculate({
      id,
      checkoutUrl: '#mock-checkout',
      totalQuantity: 0,
      cost: {
        subtotalAmount: { amount: '0.00', currencyCode: 'USD' },
        totalAmount: { amount: '0.00', currencyCode: 'USD' },
      },
      lines: (lines ?? []).map((l) => ({
        id: generateId(),
        quantity: l.quantity,
        merchandiseId: l.merchandiseId,
        title: 'Variante mock',
        productHandle: 'mock',
        productTitle: 'Producto mock',
        image: null,
        price: { amount: '0.00', currencyCode: 'USD' },
      })),
    });
    carts.set(id, cart);
    return cart;
  }

  async addLines(
    cartId: string,
    lines: Array<{ merchandiseId: string; quantity: number }>,
  ): Promise<Cart> {
    const cart = carts.get(cartId);
    if (!cart) throw new Error(`Mock cart ${cartId} not found`);

    for (const l of lines) {
      const existing = cart.lines.find((cl) => cl.merchandiseId === l.merchandiseId);
      if (existing) {
        existing.quantity += l.quantity;
      } else {
        cart.lines.push({
          id: generateId(),
          quantity: l.quantity,
          merchandiseId: l.merchandiseId,
          title: 'Variante seleccionada',
          productHandle: 'mock',
          productTitle: 'Producto mock',
          image: null,
          price: { amount: '14.99', currencyCode: 'USD' },
        });
      }
    }

    const updated = recalculate(cart);
    carts.set(cartId, updated);
    return updated;
  }

  async updateLineQuantity(cartId: string, lineId: string, quantity: number): Promise<Cart> {
    const cart = carts.get(cartId);
    if (!cart) throw new Error(`Mock cart ${cartId} not found`);

    const line = cart.lines.find((l) => l.id === lineId);
    if (line) {
      line.quantity = quantity;
      if (quantity <= 0) {
        cart.lines = cart.lines.filter((l) => l.id !== lineId);
      }
    }

    const updated = recalculate(cart);
    carts.set(cartId, updated);
    return updated;
  }

  async removeLines(cartId: string, lineIds: string[]): Promise<Cart> {
    const cart = carts.get(cartId);
    if (!cart) throw new Error(`Mock cart ${cartId} not found`);

    cart.lines = cart.lines.filter((l) => !lineIds.includes(l.id));

    const updated = recalculate(cart);
    carts.set(cartId, updated);
    return updated;
  }
}
