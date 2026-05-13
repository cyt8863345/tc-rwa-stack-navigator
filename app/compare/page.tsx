'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Link from 'next/link'
import protocols from '../../data/protocols.json'
import { ArrowLeft, Check, X, ExternalLink } from 'lucide-react'

type Protocol = typeof protocols[0]

function fmt(n: number) {
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `$${(n / 1e6).toFixed(0)}M`
  if (n >= 1e3) return `$${(n / 1e3).toFixed(0)}K`
  return n === 0 ? 'No min' : `$${n}`
}

const CATEGORY_LABELS: Record<string, string> = {
  tbills: 'T-Bills',
  credit: 'Private Credit',
  commodities: 'Commodities',
  real_estate: 'Real Estate',
  equity: 'Equity',
  mixed: 'Mixed',
}

const COMPOSABLE_COLORS: Record<string, string> = {
  high: 'text-emerald-400',
  medium: 'text-yellow-400',
  low: 'text-red-400',
  none: 'text-zinc-500',
}

function Bool({ val }: { val: boolean }) {
  return val
    ? <Check size={16} className="text-emerald-400 mx-auto" />
    : <X size={16} className="text-red-400 mx-auto" />
}

const ROWS: { label: string; key: keyof Protocol | string; render?: (p: Protocol) => React.ReactNode }[] = [
  { label: 'Category',       key: 'category',      render: p => CATEGORY_LABELS[p.category] || p.category },
  { label: 'TVL',            key: 'tvl_usd',        render: p => fmt(p.tvl_usd) },
  { label: 'Yield',          key: 'yield_min',      render: p => `${p.yield_min}–${p.yield_max}%` },
  { label: 'Min Investment', key: 'min_investment_usd', render: p => fmt(p.min_investment_usd) },
  { label: 'Access',         key: 'access_type',    render: p => p.access_type.charAt(0).toUpperCase() + p.access_type.slice(1) },
  { label: 'Underlying',     key: 'underlying',     render: p => (p.underlying as string[]).join(', ') },
  { label: 'Custody',        key: 'custody' },
  { label: 'Chains',         key: 'chains',         render: p => (p.chains as string[]).slice(0, 3).join(', ') },
  { label: 'DeFi Composable',key: 'defi_composable',render: p => (
      <span className={COMPOSABLE_COLORS[p.defi_composable] || 'text-zinc-400'}>
        {p.defi_composable.charAt(0).toUpperCase() + p.defi_composable.slice(1)}
      </span>
    )
  },
  { label: 'Non-US Friendly',key: 'non_us_friendly',render: p => <Bool val={p.non_us_friendly} /> },
  { label: 'MiCA Ready',     key: 'mica_ready',     render: p => <Bool val={p.mica_ready} /> },
  { label: 'US Persons',     key: 'us_persons',     render: p => <Bool val={p.us_persons} /> },
]

function CompareTable({ ids }: { ids: string[] }) {
  const selected = ids
    .map(id => protocols.find(p => p.id === id))
    .filter(Boolean) as Protocol[]

  if (selected.length === 0) {
    return (
      <div className="text-center py-24 text-zinc-500">
        <p className="text-xl mb-4">No protocols selected.</p>
        <Link href="/" className="text-blue-400 hover:underline">← Go back and select up to 4</Link>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse min-w-[600px]">
        <thead>
          <tr>
            <th className="text-left py-3 px-4 text-zinc-500 font-medium w-36 text-sm sticky left-0 bg-zinc-950 z-10">
              Protocol
            </th>
            {selected.map(p => (
              <th key={p.id} className="py-3 px-4 text-center min-w-[160px]">
                <div className="font-semibold text-white">{p.name}</div>
                <div className="text-xs text-zinc-500 mt-0.5">{p.tagline.slice(0, 45)}…</div>
                <a
                  href={p.protocol_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-400 hover:underline mt-1"
                >
                  Visit <ExternalLink size={10} />
                </a>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row, i) => (
            <tr
              key={row.label}
              className={i % 2 === 0 ? 'bg-zinc-900/40' : 'bg-transparent'}
            >
              <td className="py-3 px-4 text-zinc-400 text-sm font-medium sticky left-0 bg-inherit z-10">
                {row.label}
              </td>
              {selected.map(p => (
                <td key={p.id} className="py-3 px-4 text-center text-sm text-zinc-200">
                  {row.render ? row.render(p) : String(p[row.key as keyof Protocol])}
                </td>
              ))}
            </tr>
          ))}
          {/* Notes row */}
          <tr className="bg-zinc-900/40">
            <td className="py-3 px-4 text-zinc-400 text-sm font-medium sticky left-0 bg-zinc-900/40 z-10">
              Notes
            </td>
            {selected.map(p => (
              <td key={p.id} className="py-3 px-4 text-center text-xs text-zinc-500 leading-relaxed">
                {p.yield_note}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

function ComparePageInner() {
  const params = useSearchParams()
  const ids = (params.get('ids') || '').split(',').filter(Boolean)

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <div className="border-b border-zinc-800 px-6 py-4 flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
          <ArrowLeft size={16} />
          <span className="text-sm">Back to directory</span>
        </Link>
        <div className="h-4 w-px bg-zinc-700" />
        <h1 className="text-lg font-semibold">
          Compare Protocols
          <span className="text-zinc-500 font-normal text-sm ml-2">({ids.length} selected)</span>
        </h1>
      </div>

      {/* Table */}
      <div className="p-6">
        <CompareTable ids={ids} />
      </div>

      {/* CTA */}
      {ids.length > 0 && (
        <div className="px-6 pb-12 text-center">
          <p className="text-zinc-500 text-sm mb-3">Want a personalized allocation across these protocols?</p>
          <Link
            href={`/stack-builder?ids=${ids.join(',')}`}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            Build my RWA stack →
          </Link>
        </div>
      )}
    </main>
  )
}

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">Loading…</div>}>
      <ComparePageInner />
    </Suspense>
  )
}
