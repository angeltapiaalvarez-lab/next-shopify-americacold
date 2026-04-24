'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';

type Props = {
  lineId: string;
  quantity: number;
};

export function CartActions({ lineId, quantity }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  async function update(nextQuantity: number) {
    await fetch('/api/cart', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lineId, quantity: nextQuantity }),
    });

    startTransition(() => {
      router.refresh();
    });
  }

  async function remove() {
    await fetch('/api/cart', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lineId }),
    });

    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div className="flex items-center gap-2">
      <button className="btn-secondary" disabled={pending || quantity <= 1} onClick={() => update(quantity - 1)}>
        -
      </button>
      <span className="min-w-8 text-center text-sm font-semibold">{quantity}</span>
      <button className="btn-secondary" disabled={pending} onClick={() => update(quantity + 1)}>
        +
      </button>
      <button className="text-sm font-medium text-red-600" disabled={pending} onClick={remove}>
        Remove
      </button>
    </div>
  );
}
