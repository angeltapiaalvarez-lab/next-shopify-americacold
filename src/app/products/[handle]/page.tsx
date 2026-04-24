import { notFound } from 'next/navigation';
import { AddToCartForm } from '@/components/AddToCartForm';
import { GetProductByHandle } from '@/application/use-cases/GetProductByHandle';
import { productRepository } from '@/lib/repositories';
import type { ProductMeta } from '@/core/entities/product';
import { translations } from '@/lib/i18n';

// Intensity dot bar
function IntensityBar({ level }: { level: 1 | 2 | 3 }) {
  return (
    <span style={{ letterSpacing: '.1em', fontSize: '1.1rem' }}>
      {'●'.repeat(level)}
      <span style={{ opacity: .3 }}>{'●'.repeat(3 - level)}</span>
    </span>
  );
}

// Pairing chip
function PairingChip({ label }: { label: string }) {
  return (
    <span style={{
      display: 'inline-block', background: 'var(--muted)',
      border: '1px solid var(--border)', borderRadius: '999px',
      padding: '.25rem .75rem', fontSize: '.78rem', fontWeight: 500,
    }}>
      {label}
    </span>
  );
}

export default async function ProductDetailPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const useCase = new GetProductByHandle(productRepository);
  const product = await useCase.execute(handle);

  if (!product) notFound();

  // Server-side translations (default ES, client will hydrate)
  const t = translations.es.detail;
  const meta: ProductMeta = product.meta ?? {};

  return (
    <div className="container-shell" style={{ paddingTop: '2.5rem', paddingBottom: '5rem' }}>
      {/* Breadcrumb */}
      <nav style={{ fontSize: '.8rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
        <a href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Inicio</a>
        {' / '}
        <a href="/#store-tabs" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Productos</a>
        {' / '}
        <span style={{ color: 'var(--fg)', fontWeight: 600 }}>{product.title}</span>
      </nav>

      <div style={{ display: 'grid', gap: '3rem', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
        {/* Image */}
        <div style={{ borderRadius: '1.25rem', overflow: 'hidden', background: 'var(--muted)', aspectRatio: '1/1', position: 'relative' }}>
          {product.featuredImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.featuredImage.url}
              alt={product.featuredImage.altText ?? product.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '5rem' }}>🧀</div>
          )}
          {/* Origin badge */}
          {meta.origin && (
            <div style={{
              position: 'absolute', bottom: '1rem', left: '1rem',
              background: 'rgba(255,255,255,.92)', backdropFilter: 'blur(6px)',
              borderRadius: '999px', padding: '.35rem 1rem',
              fontSize: '.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '.4rem',
            }}>
              {meta.flagEmoji} {meta.origin}
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Tags */}
          <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
            {product.tags.map(tag => (
              <span key={tag} style={{ background: 'var(--accent-light)', color: 'var(--accent-dark)', borderRadius: '999px', padding: '.2rem .7rem', fontSize: '.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em' }}>
                {tag}
              </span>
            ))}
          </div>

          {/* Title + description */}
          <div>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem,4vw,2.5rem)', fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1.2 }}>
              {product.title}
            </h1>
            <p style={{ marginTop: '.75rem', lineHeight: 1.8, color: 'var(--text-muted)', fontSize: '.95rem' }}>{product.description}</p>
          </div>

          {/* Metadata grid */}
          {(meta.milkType || meta.aging || meta.intensity) && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '.75rem' }}>
              {meta.milkType && (
                <div style={{ background: 'var(--muted)', borderRadius: '.75rem', padding: '.75rem', textAlign: 'center' }}>
                  <p style={{ fontSize: '.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--text-muted)', marginBottom: '.25rem' }}>{t.milkType}</p>
                  <p style={{ fontWeight: 700, fontSize: '.85rem' }}>{t.milkNames[meta.milkType]}</p>
                </div>
              )}
              {meta.aging && (
                <div style={{ background: 'var(--muted)', borderRadius: '.75rem', padding: '.75rem', textAlign: 'center' }}>
                  <p style={{ fontSize: '.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--text-muted)', marginBottom: '.25rem' }}>{t.aging}</p>
                  <p style={{ fontWeight: 700, fontSize: '.85rem' }}>{t.agingNames[meta.aging]}</p>
                </div>
              )}
              {meta.intensity && (
                <div style={{ background: 'var(--muted)', borderRadius: '.75rem', padding: '.75rem', textAlign: 'center' }}>
                  <p style={{ fontSize: '.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--text-muted)', marginBottom: '.25rem' }}>{t.intensity}</p>
                  <IntensityBar level={meta.intensity} />
                </div>
              )}
            </div>
          )}

          {/* Price + Add to cart */}
          <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: '.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--text-muted)' }}>{t.from}</p>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 700, color: 'var(--accent)', marginTop: '.1rem' }}>
                {product.priceRange.minVariantPrice.amount} <span style={{ fontSize: '1rem', fontWeight: 500 }}>{product.priceRange.minVariantPrice.currencyCode}</span>
              </p>
            </div>
            <AddToCartForm
              variants={product.variants.map(v => ({ id: v.id, title: v.title, availableForSale: v.availableForSale }))}
            />
          </div>

          {/* Pairings */}
          {meta.pairings && (
            <div className="card" style={{ padding: '1.5rem' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>
                {t.pairings}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
                {meta.pairings.wines.length > 0 && (
                  <div>
                    <p style={{ fontSize: '.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '.4rem' }}>{t.wines}</p>
                    <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}>
                      {meta.pairings.wines.map(w => <PairingChip key={w} label={w} />)}
                    </div>
                  </div>
                )}
                {meta.pairings.fruits.length > 0 && (
                  <div>
                    <p style={{ fontSize: '.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '.4rem' }}>{t.fruits}</p>
                    <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}>
                      {meta.pairings.fruits.map(f => <PairingChip key={f} label={f} />)}
                    </div>
                  </div>
                )}
                {meta.pairings.others.length > 0 && (
                  <div>
                    <p style={{ fontSize: '.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '.4rem' }}>{t.others}</p>
                    <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}>
                      {meta.pairings.others.map(o => <PairingChip key={o} label={o} />)}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
