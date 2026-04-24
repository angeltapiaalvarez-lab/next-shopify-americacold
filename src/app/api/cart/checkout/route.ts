import { NextResponse } from 'next/server';
import { getCurrentCart } from '@/lib/cart';

export async function GET() {
  const cart = await getCurrentCart();

  if (!cart) {
    return NextResponse.json({ ok: false, message: 'Cart not found.' }, { status: 404 });
  }

  return NextResponse.json({ ok: true, checkoutUrl: cart.checkoutUrl });
}
