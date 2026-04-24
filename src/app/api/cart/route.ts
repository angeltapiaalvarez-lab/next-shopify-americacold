import { NextResponse } from 'next/server';
import { z } from 'zod';
import { cartRepository } from '@/lib/repositories';
import { ensureCart } from '@/lib/cart';
import { cookies } from 'next/headers';

const CART_COOKIE_NAME = 'shopify_cart_id';

const addSchema = z.object({
  merchandiseId: z.string().min(1),
  quantity: z.number().int().positive(),
});

const updateSchema = z.object({
  lineId: z.string().min(1),
  quantity: z.number().int().positive(),
});

const removeSchema = z.object({
  lineId: z.string().min(1),
});

export async function GET() {
  try {
    const cookieStore = await cookies();
    const cartId = cookieStore.get(CART_COOKIE_NAME)?.value;
    if (!cartId) return NextResponse.json(null);
    const cart = await cartRepository.getCart(cartId);
    return NextResponse.json(cart);
  } catch {
    return NextResponse.json(null);
  }
}

export async function POST(request: Request) {
  try {
    const body = addSchema.parse(await request.json());
    await ensureCart([{ merchandiseId: body.merchandiseId, quantity: body.quantity }]);

    return NextResponse.json({ ok: true, message: 'Product added to cart.' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ ok: false, message }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = updateSchema.parse(await request.json());
    const cookieStore = await cookies();
    const cartId = cookieStore.get(CART_COOKIE_NAME)?.value;

    if (!cartId) {
      return NextResponse.json({ ok: false, message: 'Cart not found.' }, { status: 404 });
    }

    const cart = await cartRepository.updateLineQuantity(cartId, body.lineId, body.quantity);
    return NextResponse.json({ ok: true, cart });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ ok: false, message }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  try {
    const body = removeSchema.parse(await request.json());
    const cookieStore = await cookies();
    const cartId = cookieStore.get(CART_COOKIE_NAME)?.value;

    if (!cartId) {
      return NextResponse.json({ ok: false, message: 'Cart not found.' }, { status: 404 });
    }

    const cart = await cartRepository.removeLines(cartId, [body.lineId]);
    return NextResponse.json({ ok: true, cart });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ ok: false, message }, { status: 400 });
  }
}
