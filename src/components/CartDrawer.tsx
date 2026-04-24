'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';

export function CartDrawer() {
  const { isOpen, cart, isLoading, closeCart } = useCart();
  const { t } = useLanguage();
  const d = t.cartDrawer;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          onClick={closeCart}
          style={{
            position: 'fixed', inset: 0, zIndex: 60,
            background: 'rgba(26,15,2,.45)',
            backdropFilter: 'blur(4px)',
            animation: 'fadeIn .2s ease',
          }}
        />
      )}

      {/* Panel */}
      <aside
        style={{
          position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 70,
          width: 'min(420px, 100vw)',
          background: 'var(--card-bg)',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex', flexDirection: 'column',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform .35s cubic-bezier(.4,0,.2,1)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 700 }}>
            🧀 {d.title}
          </h2>
          <button
            onClick={closeCart}
            aria-label="Cerrar carrito"
            style={{ background: 'var(--muted)', border: 'none', borderRadius: '999px', width: '2rem', height: '2rem', cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem 1.5rem' }}>
          {isLoading ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)', fontSize: '.9rem' }}>
              {d.loading}
            </div>
          ) : !cart || !cart.lines.length ? (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🧀</div>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '.5rem' }}>{d.empty}</p>
              <p style={{ fontSize: '.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{d.emptyHint}</p>
              <button onClick={closeCart} className="btn-accent" style={{ fontSize: '.85rem' }}>{d.continueShopping}</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cart.lines.map((line) => (
                <div key={line.id} style={{ display: 'flex', gap: '1rem', padding: '1rem', background: 'var(--muted)', borderRadius: '.75rem' }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '.5rem', background: 'var(--border)', overflow: 'hidden', flexShrink: 0 }}>
                    {line.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={line.image.url} alt={line.image.altText ?? line.productTitle} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '1.5rem' }}>🧀</div>}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: 700, fontSize: '.9rem', fontFamily: 'var(--font-heading)', lineHeight: 1.3 }}>{line.productTitle}</p>
                    <p style={{ fontSize: '.78rem', color: 'var(--text-muted)', marginTop: '.1rem' }}>{line.title}</p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '.5rem' }}>
                      <span style={{ fontWeight: 700, fontSize: '.9rem', color: 'var(--accent)' }}>
                        {line.price.amount} {line.price.currencyCode}
                      </span>
                      <span style={{ fontSize: '.8rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,.6)', borderRadius: '999px', padding: '.15rem .6rem' }}>
                        ×{line.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart && cart.lines.length > 0 && (
          <div style={{ borderTop: '1px solid var(--border)', padding: '1.25rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600 }}>{d.subtotal}</span>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)' }}>
                {cart.cost.subtotalAmount.amount} {cart.cost.subtotalAmount.currencyCode}
              </span>
            </div>
            <Link
              href="/cart"
              onClick={closeCart}
              className="btn-accent"
              style={{ textAlign: 'center', display: 'block', textDecoration: 'none' }}
            >
              {d.checkout}
            </Link>
            <button onClick={closeCart} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '.82rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              ← {d.continueShopping}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
