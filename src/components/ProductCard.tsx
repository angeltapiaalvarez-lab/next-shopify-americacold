'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import type { Product } from '@/core/entities/product';

export function ProductCard({ product }: { product: Product }) {
  const { t } = useLanguage();
  const price = product.priceRange.minVariantPrice;

  return (
    <article className="product-card">
      {/* Image */}
      <div className="product-card-img-wrap">
        {product.featuredImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
          />
        ) : (
          <div
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              height: '100%', fontSize: '3rem',
            }}
          >
            🧀
          </div>
        )}

        {/* Price badge */}
        <span className="product-card-price">
          {price.amount} {price.currencyCode}
        </span>

        {/* Top tag */}
        {product.tags[0] && (
          <span className="product-card-tag">{product.tags[0]}</span>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '1.1rem', display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
        <div>
          <h3 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.05rem', fontWeight: 700,
            lineHeight: 1.3, color: 'var(--fg)',
          }}>
            {product.title}
          </h3>
          <p style={{
            marginTop: '.35rem', fontSize: '.82rem',
            color: 'var(--text-muted)', lineHeight: 1.5,
            display: '-webkit-box', WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {product.description}
          </p>
        </div>

        <Link
          href={`/products/${product.handle}`}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--fg)', color: '#fff',
            borderRadius: '.65rem', padding: '.6rem 1rem',
            fontSize: '.82rem', fontWeight: 600,
            textDecoration: 'none', transition: 'opacity .2s, transform .2s',
            marginTop: 'auto',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '.85'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'none'; }}
        >
          {t.products.viewProduct}
        </Link>
      </div>
    </article>
  );
}
