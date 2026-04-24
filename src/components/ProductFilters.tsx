'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import type { Product } from '@/core/entities/product';

type MilkFilter = 'cow' | 'sheep' | 'goat' | 'blue' | null;
type AgingFilter = 'fresh' | 'semi' | 'cured' | 'extra' | null;
type IntensityFilter = 1 | 2 | 3 | null;

interface Props {
  products: Product[];
  onFilter: (filtered: Product[]) => void;
}

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '.3rem',
        padding: '.35rem .85rem', borderRadius: '999px',
        fontSize: '.8rem', fontWeight: 600, cursor: 'pointer',
        border: active ? '1.5px solid var(--accent)' : '1.5px solid var(--border)',
        background: active ? 'var(--accent-light)' : 'var(--card-bg)',
        color: active ? 'var(--accent-dark)' : 'var(--text-muted)',
        transition: 'all .2s', whiteSpace: 'nowrap',
      }}
    >
      {label}
    </button>
  );
}

export function ProductFilters({ products, onFilter }: Props) {
  const { t } = useLanguage();
  const f = t.filters;

  const [milk, setMilk] = useState<MilkFilter>(null);
  const [aging, setAging] = useState<AgingFilter>(null);
  const [intensity, setIntensity] = useState<IntensityFilter>(null);

  useEffect(() => {
    let result = [...products];
    if (milk) {
      result = milk === 'blue'
        ? result.filter(p => p.meta?.isBlue)
        : result.filter(p => p.meta?.milkType === milk);
    }
    if (aging) result = result.filter(p => p.meta?.aging === aging);
    if (intensity) result = result.filter(p => p.meta?.intensity === intensity);
    onFilter(result);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [milk, aging, intensity, products]);


  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.25rem', background: 'var(--muted)', borderRadius: '.85rem', marginBottom: '1.5rem' }}>
      {/* Milk type */}
      <div>
        <p style={{ fontSize: '.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--text-muted)', marginBottom: '.5rem' }}>
          {f.milkLabel}
        </p>
        <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
          <Chip label={f.all} active={milk === null} onClick={() => setMilk(null)} />
          {(Object.entries(f.milkTypes) as [MilkFilter, string][]).map(([key, label]) => (
            <Chip key={key} label={label} active={milk === key} onClick={() => setMilk(milk === key ? null : key)} />
          ))}
        </div>
      </div>

      {/* Aging */}
      <div>
        <p style={{ fontSize: '.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--text-muted)', marginBottom: '.5rem' }}>
          {f.agingLabel}
        </p>
        <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
          <Chip label={f.all} active={aging === null} onClick={() => setAging(null)} />
          {(Object.entries(f.aging) as [AgingFilter, string][]).map(([key, label]) => (
            <Chip key={key} label={label} active={aging === key} onClick={() => setAging(aging === key ? null : key)} />
          ))}
        </div>
      </div>

      {/* Intensity */}
      <div>
        <p style={{ fontSize: '.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--text-muted)', marginBottom: '.5rem' }}>
          {f.intensityLabel}
        </p>
        <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
          <Chip label={f.all} active={intensity === null} onClick={() => setIntensity(null)} />
          {([1, 2, 3] as const).map((n) => (
            <Chip
              key={n}
              label={`${'●'.repeat(n)}${'○'.repeat(3 - n)} ${f.intensity[n]}`}
              active={intensity === n}
              onClick={() => setIntensity(intensity === n ? null : n)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
