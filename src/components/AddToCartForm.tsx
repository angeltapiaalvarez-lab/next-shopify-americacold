'use client';

import { useState } from 'react';

export function AddToCartForm({ variants }: { variants: Array<{ id: string; title: string; availableForSale: boolean }> }) {
  const [variantId, setVariantId] = useState(variants[0]?.id ?? '');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function onSubmit(formData: FormData) {
    setLoading(true);
    setMessage('');

    const response = await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        merchandiseId: formData.get('merchandiseId'),
        quantity: Number(formData.get('quantity')),
      }),
    });

    const data = (await response.json()) as { ok: boolean; message?: string };

    setLoading(false);
    setMessage(data.message ?? (data.ok ? 'Added to cart.' : 'Unable to add product.'));
  }

  return (
    <form
      action={onSubmit}
      className="card space-y-4 p-5"
    >
      <div>
        <label className="mb-2 block text-sm font-medium">Variant</label>
        <select
          name="merchandiseId"
          value={variantId}
          onChange={(event) => setVariantId(event.target.value)}
          className="input"
        >
          {variants.map((variant) => (
            <option key={variant.id} value={variant.id} disabled={!variant.availableForSale}>
              {variant.title} {variant.availableForSale ? '' : '(out of stock)'}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Quantity</label>
        <input
          className="input"
          type="number"
          name="quantity"
          min={1}
          max={20}
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
        />
      </div>

      <button type="submit" className="btn-primary w-full" disabled={loading || !variantId}>
        {loading ? 'Adding...' : 'Add to cart'}
      </button>

      {message ? <p className="text-sm text-neutral-600">{message}</p> : null}
    </form>
  );
}
