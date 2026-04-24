'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { type Locale } from '@/lib/i18n';
import { useEffect, useState } from 'react';
import { env } from '@/lib/env';

export function SiteHeader() {
  const { locale, t, setLocale } = useLanguage();
  const { openCart, cart } = useCart();
  const cartQty = cart?.totalQuantity ?? null;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'sticky', top: 0, zIndex: 50,
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        background: scrolled ? 'rgba(253,248,242,.95)' : 'rgba(253,248,242,.80)',
        backdropFilter: 'blur(12px)',
        transition: 'background .3s, border-color .3s, box-shadow .3s',
        boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
      }}
    >
      <div className="container-shell" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 2rem' }}>
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.3rem',
            fontWeight: 700,
            color: 'var(--fg)',
            textDecoration: 'none',
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'center',
            gap: '.5rem',
          }}
        >
          🧀 <span>{env.NEXT_PUBLIC_SITE_NAME}</span>
        </Link>

        {/* Right nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
          {/* Language toggle */}
          <button
            onClick={() => setLocale(locale === 'es' ? 'en' : ('es' as Locale))}
            aria-label="Cambiar idioma"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '.3rem',
              border: '1px solid var(--border)', borderRadius: '999px',
              background: 'var(--card-bg)', padding: '.35rem .9rem',
              fontSize: '.8rem', fontWeight: 600, cursor: 'pointer',
              transition: 'background .2s',
            }}
          >
            <span style={{ color: locale === 'es' ? 'var(--fg)' : 'var(--text-muted)' }}>ES</span>
            <span style={{ color: 'var(--border)' }}>|</span>
            <span style={{ color: locale === 'en' ? 'var(--fg)' : 'var(--text-muted)' }}>EN</span>
          </button>

          {/* Cart button — opens drawer */}
          <button
            onClick={openCart}
            aria-label="Abrir carrito"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '.4rem',
              background: 'var(--fg)', color: '#fff',
              borderRadius: '999px', padding: '.45rem 1.1rem',
              fontSize: '.85rem', fontWeight: 600,
              border: 'none', cursor: 'pointer', transition: 'opacity .2s',
            }}
          >
            🛒 {t.nav.cart}
            {cartQty ? (
              <span style={{
                background: 'var(--accent)', color: '#fff',
                borderRadius: '999px', padding: '.1rem .45rem',
                fontSize: '.7rem', fontWeight: 700,
              }}>
                {cartQty}
              </span>
            ) : null}
          </button>
        </nav>
      </div>
    </header>
  );
}
