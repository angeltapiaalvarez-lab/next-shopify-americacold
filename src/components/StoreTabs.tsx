'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import type { Product } from '@/core/entities/product';
import { ProductCard } from './ProductCard';
import { ProductFilters } from './ProductFilters';
import { isShopifyConfigured } from '@/lib/env';

type Tab = 'products' | 'about' | 'contact';

/* ─── Contact form ──────────────────────────────────────────────────────────── */
function ContactForm() {
  const { t } = useLanguage();
  const f = t.contact.form;
  const [sent, setSent] = useState(false);

  return (
    <div className="card" style={{ padding: '1.75rem' }}>
      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.25rem' }}>
        {f.title}
      </h3>
      {sent ? (
        <p style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '.75rem', padding: '1rem', color: '#166534', fontSize: '.9rem' }}>
          ✅ {f.sent}
        </p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '.4rem' }}>{f.name}</label>
            <input required className="input" type="text" />
          </div>
          <div>
            <label style={{ fontSize: '.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '.4rem' }}>{f.email}</label>
            <input required className="input" type="email" />
          </div>
          <div>
            <label style={{ fontSize: '.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '.4rem' }}>{f.message}</label>
            <textarea required className="input" style={{ minHeight: '120px', resize: 'none' }} />
          </div>
          <button type="submit" className="btn-accent" style={{ marginTop: '.25rem' }}>
            {f.send}
          </button>
        </form>
      )}
    </div>
  );
}

/* ─── About tab ─────────────────────────────────────────────────────────────── */
function AboutTab() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <div className="tab-content" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <span className="section-eyebrow">🧀 {a.subtitle}</span>
        <h2 className="section-title">{a.title}</h2>
      </div>

      {/* Story */}
      <div className="card" style={{ padding: '2.5rem', background: 'linear-gradient(135deg,#fdf8f2,#fdf3e0)' }}>
        <p style={{ fontSize: '1.05rem', lineHeight: 1.85, color: 'var(--fg)', whiteSpace: 'pre-line', fontStyle: 'italic', fontFamily: 'var(--font-heading)' }}>
          "{a.story.trim()}"
        </p>
      </div>

      {/* Mission + Vision */}
      <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}>
        {[
          { icon: '🎯', ...a.mission },
          { icon: '🔭', ...a.vision },
        ].map((item) => (
          <div key={item.title} className="card" style={{ padding: '1.75rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '.75rem' }}>{item.icon}</div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '.5rem' }}>{item.title}</h3>
            <p style={{ fontSize: '.9rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{item.text}</p>
          </div>
        ))}
      </div>

      {/* Values */}
      <div className="card" style={{ padding: '1.75rem' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem' }}>{a.values.title}</h3>
        <div style={{ display: 'grid', gap: '.75rem', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))' }}>
          {a.values.list.map((v) => (
            <div key={v} style={{
              display: 'flex', alignItems: 'center', gap: '.6rem',
              background: 'var(--muted)', borderRadius: '.65rem',
              padding: '.65rem 1rem', fontSize: '.875rem', fontWeight: 500,
            }}>
              <span style={{ color: 'var(--accent)', fontSize: '1.1rem' }}>✓</span> {v}
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>{a.team.title}</h3>
        <div style={{ display: 'grid', gap: '1.25rem', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))' }}>
          {a.team.members.map((m) => (
            <div key={m.name} className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
              <div style={{
                width: '4rem', height: '4rem', borderRadius: '999px',
                background: 'var(--muted)', fontSize: '1.8rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto .75rem',
              }}>
                {m.emoji}
              </div>
              <p style={{ fontWeight: 700, fontFamily: 'var(--font-heading)' }}>{m.name}</p>
              <p style={{ fontSize: '.8rem', color: 'var(--text-muted)', marginTop: '.25rem' }}>{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Contact tab ───────────────────────────────────────────────────────────── */
function ContactTab() {
  const { t } = useLanguage();
  const c = t.contact;

  const info = [
    { icon: '📍', label: c.address.label, value: c.address.value },
    { icon: '📞', label: c.phone.label, value: c.phone.value },
    { icon: '✉️', label: c.email.label, value: c.email.value },
    { icon: '🕐', label: c.hours.label, value: c.hours.value },
  ];

  return (
    <div className="tab-content" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '520px', margin: '0 auto' }}>
        <span className="section-eyebrow">📍 {c.subtitle}</span>
        <h2 className="section-title">{c.title}</h2>
      </div>

      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))' }}>
        {/* Info + map */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {info.map((item) => (
            <div key={item.label} className="card" style={{ display: 'flex', gap: '1rem', padding: '1.25rem' }}>
              <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
              <div>
                <p style={{ fontSize: '.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--text-muted)', marginBottom: '.2rem' }}>
                  {item.label}
                </p>
                <p style={{ fontSize: '.9rem', color: 'var(--fg)', whiteSpace: 'pre-line', lineHeight: 1.6 }}>
                  {item.value}
                </p>
              </div>
            </div>
          ))}

          {/* Map placeholder */}
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{
              height: '160px', background: 'linear-gradient(135deg,#f5ede0,#fdf3e0)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-muted)', fontSize: '.9rem', gap: '.5rem',
            }}>
              🗺️ Managua, Nicaragua
            </div>
          </div>
        </div>

        {/* Form */}
        <ContactForm />
      </div>
    </div>
  );
}

/* ─── Products tab ──────────────────────────────────────────────────────────── */
function ProductsTab({ products }: { products: Product[] }) {
  const { t } = useLanguage();
  const p = t.products;
  const f = t.filters;
  const [filtered, setFiltered] = useState<Product[]>(products);

  return (
    <div className="tab-content" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {!isShopifyConfigured && (
        <div style={{ borderRadius: '.75rem', border: '1px solid #fde68a', background: '#fffbeb', padding: '.9rem 1.25rem', fontSize: '.85rem', color: '#92400e' }}>
          {p.demoBanner}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h2 className="section-title">{p.title}</h2>
        <span style={{ fontSize: '.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
          {isShopifyConfigured ? p.shopifyLabel : p.demoLabel}
        </span>
      </div>

      <ProductFilters products={products} onFilter={setFiltered} />

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '.75rem' }}>🔍</div>
          <p style={{ fontSize: '.95rem' }}>{f.noResults}</p>
        </div>
      ) : (
        <>
          <p style={{ fontSize: '.8rem', color: 'var(--text-muted)' }}>
            {filtered.length} {f.results}
          </p>
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))' }}>
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ─── Main StoreTabs ────────────────────────────────────────────────────────── */
export function StoreTabs({ products }: { products: Product[] }) {
  const { t } = useLanguage();
  const [active, setActive] = useState<Tab>('products');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'products', label: t.tabs.products },
    { id: 'about', label: t.tabs.about },
    { id: 'contact', label: t.tabs.contact },
  ];

  return (
    <div id="store-tabs">
      {/* Tab bar */}
      <div className="tab-bar">
        <div className="container-shell" style={{ display: 'flex' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`tab-btn${active === tab.id ? ' active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="container-shell" style={{ paddingTop: '3rem', paddingBottom: '5rem' }}>
        {active === 'products' && <ProductsTab products={products} />}
        {active === 'about' && <AboutTab />}
        {active === 'contact' && <ContactTab />}
      </div>
    </div>
  );
}
