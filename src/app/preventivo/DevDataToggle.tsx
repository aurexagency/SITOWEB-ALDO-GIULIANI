'use client';

// ── DEV ONLY ────────────────────────────────────────────────────────────────
// Interruttore "Demo data / Worst case" per la skill break-ui.
// Montato solo quando process.env.NODE_ENV !== 'production' (PreventivoBrief).
// Volutamente neutro: non fa parte del design sotto test.

import { useSearchParams } from 'next/navigation';

const STATES = [
  { id: 'demo', label: 'Demo data' },
  { id: 'worst', label: 'Worst case' },
  { id: 'error', label: 'Errore server' },
] as const;

export function DevDataToggle() {
  const params = useSearchParams();
  const active = params.get('data') ?? 'demo';

  const hrefFor = (id: string) => {
    const next = new URLSearchParams(params.toString());
    if (id === 'demo') next.delete('data');
    else next.set('data', id);
    const qs = next.toString();
    return qs ? `?${qs}` : '?';
  };

  return (
    <div
      role="group"
      aria-label="Dati di test (solo sviluppo)"
      style={{
        position: 'fixed',
        bottom: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 2147483647,
        display: 'flex',
        gap: 2,
        padding: 3,
        borderRadius: 999,
        background: '#d4d4d8',
        fontFamily: 'system-ui, sans-serif',
        fontSize: 12,
        boxShadow: '0 1px 4px rgba(0,0,0,.4)',
      }}
    >
      {STATES.map((s) => (
        <a
          key={s.id}
          href={hrefFor(s.id)}
          aria-current={active === s.id ? 'true' : undefined}
          style={{
            padding: '6px 12px',
            borderRadius: 999,
            color: '#18181b',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            background: active === s.id ? '#fff' : 'transparent',
            fontWeight: active === s.id ? 600 : 400,
          }}
        >
          {s.label}
        </a>
      ))}
    </div>
  );
}
