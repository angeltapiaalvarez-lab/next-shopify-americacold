import Link from 'next/link';
import { redirect } from 'next/navigation';
import { CartActions } from '@/components/CartActions';
import { getCurrentCart } from '@/lib/cart';

export default async function CartPage() {
  const cart = await getCurrentCart();

  async function goToCheckout() {
    'use server';

    const currentCart = await getCurrentCart();

    if (!currentCart) {
      redirect('/');
    }

    redirect(currentCart.checkoutUrl as Parameters<typeof redirect>[0]);
  }

  return (
    <section className="container-shell py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Your cart</h1>
          <p className="mt-2 text-neutral-600">Review your products before sending the customer to Shopify checkout.</p>
        </div>
        <Link href="/" className="btn-secondary">
          Continue shopping
        </Link>
      </div>

      {!cart || !cart.lines.length ? (
        <div className="card p-8">
          <h2 className="text-xl font-semibold">Cart is empty</h2>
          <p className="mt-2 text-neutral-600">Add products from the storefront and they will appear here.</p>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.6fr_0.8fr]">
          <div className="space-y-4">
            {cart.lines.map((line) => (
              <article key={line.id} className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 overflow-hidden rounded-xl bg-[var(--muted)]">
                    {line.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={line.image.url}
                        alt={line.image.altText ?? line.productTitle}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div>
                    <p className="font-semibold">{line.productTitle}</p>
                    <p className="text-sm text-neutral-600">{line.title}</p>
                    <p className="mt-1 text-sm font-medium">
                      {line.price.amount} {line.price.currencyCode}
                    </p>
                  </div>
                </div>

                <CartActions lineId={line.id} quantity={line.quantity} />
              </article>
            ))}
          </div>

          <aside className="card h-fit p-5">
            <h2 className="text-lg font-semibold">Summary</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Items</span>
                <span>{cart.totalQuantity}</span>
              </div>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>
                  {cart.cost.subtotalAmount.amount} {cart.cost.subtotalAmount.currencyCode}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold">
                <span>Total</span>
                <span>
                  {cart.cost.totalAmount.amount} {cart.cost.totalAmount.currencyCode}
                </span>
              </div>
            </div>

            <form action={goToCheckout} className="mt-6">
              <button type="submit" className="btn-primary w-full">
                Go to checkout
              </button>
            </form>
          </aside>
        </div>
      )}
    </section>
  );
}
