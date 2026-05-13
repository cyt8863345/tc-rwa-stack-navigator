'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { ArrowLeft, Loader2, Sparkles, ChevronDown } from 'lucide-react'
import protocols from '../../data/protocols.json'

type Protocol = typeof protocols[0]

type RiskProfile = 'conservative' | 'balanced' | 'aggressive'

interface Allocation {
  protocol: Protocol
  pct: number
  reason: string
}

function fmt(n: number) {
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `$${(n / 1e6).toFixed(0)}M`
  return n === 0 ? 'No min' : `$${n.toLocaleString()}`
}

const RISK_PROFILES: { value: RiskProfile; label: string; desc: string }[] = [
  { value: 'conservative', label: '🛡 Conservative', desc: 'Capital preservation. T-bills, IG credit, low volatility.' },
  { value: 'balanced',     label: '⚖️ Balanced',     desc: 'Mix of yield and stability. Diversified across categories.' },
  { value: 'aggressive',   label: '🚀 Aggressive',   desc: 'Max yield. Private credit, emerging market exposure.' },
]

const FOCUS_OPTIONS = [
  { value: 'any',          label: 'No preference' },
  { value: 'non_us',       label: 'Non-US investors only' },
  { value: 'mica',         label: 'MiCA compliant (EU)' },
  { value: 'defi',         label: 'DeFi composable' },
  { value: 'permissionless', label: 'Permissionless access' },
]

function buildAllocation(risk: RiskProfile, capital: number, focus: string): Allocation[] {
  let pool = [...protocols]

  // Apply focus filter
  if (focus === 'non_us') pool = pool.filter(p => p.non_us_friendly)
  if (focus === 'mica') pool = pool.filter(p => p.mica_ready)
  if (focus === 'defi') pool = pool.filter(p => p.defi_composable === 'high')
  if (focus === 'permissionless') pool = pool.filter(p => p.access_type === 'permissionless')

  // Filter by minimum investment
  pool = pool.filter(p => p.min_investment_usd === 0 || p.min_investment_usd <= capital * 0.5)

  // Score each protocol by risk profile
  const scored = pool.map(p => {
    let score = 0
    if (risk === 'conservative') {
      if (p.category === 'tbills') score += 40
      if (p.defi_composable === 'high') score += 10
      if (p.mica_ready) score += 10
      if (p.tvl_usd > 500_000_000) score += 20
      score += Math.min(p.yield_min * 2, 20)
    } else if (risk === 'balanced') {
      if (p.category === 'tbills') score += 20
      if (p.category === 'credit') score += 20
      if (p.defi_composable === 'high') score += 15
      if (p.tvl_usd > 100_000_000) score += 15
      score += Math.min(p.yield_max * 2, 30)
    } else {
      // aggressive
      if (p.category === 'credit') score += 30
      if (p.category === 'tbills') score += 10
      score += Math.min(p.yield_max * 3, 40)
      if (p.defi_composable === 'high') score += 20
    }
    return { protocol: p, score }
  }).sort((a, b) => b.score - a.score)

  const top = scored.slice(0, risk === 'conservative' ? 3 : risk === 'balanced' ? 4 : 5)
  if (!top.length) return []

  // Distribute percentages
  const totalScore = top.reduce((s, t) => s + t.score, 0)
  const allocs: Allocation[] = top.map(({ protocol: p, score }) => {
    const pct = Math.round((score / totalScore) * 100)
    let reason = ''
    if (p.category === 'tbills' && risk === 'conservative') reason = `Safest RWA category — T-bills backed by US government. TVL ${fmt(p.tvl_usd)}.`
    else if (p.defi_composable === 'high') reason = `High DeFi composability means yield stacking potential. ${p.yield_min}–${p.yield_max}% base yield.`
    else if (p.category === 'credit') reason = `Private credit for higher yield. ${p.yield_min}–${p.yield_max}% vs T-bill rates.`
    else reason = `${p.yield_min}–${p.yield_max}% yield. ${p.access_note || 'Good liquidity.'}`
    return { protocol: p, pct, reason }
  })

  // Normalize to 100%
  const total = allocs.reduce((s, a) => s + a.pct, 0)
  if (total !== 100) allocs[0].pct += (100 - total)

  return allocs
}

const CAPITAL_OPTIONS = [
  { value: 10_000,     label: '$10K' },
  { value: 50_000,     label: '$50K' },
  { value: 100_000,    label: '$100K' },
  { value: 500_000,    label: '$500K' },
  { value: 1_000_000,  label: '$1M+' },
]

export default function StackBuilderPage() {
  const [risk, setRisk] = useState<RiskProfile>('balanced')
  const [capital, setCapital] = useState(100_000)
  const [focus, setFocus] = useState('any')
  const [result, setResult] = useState<Allocation[] | null>(null)
  const [loading, setLoading] = useState(false)

  const build = useCallback(() => {
    setLoading(true)
    setResult(null)
    // Small delay for UX
    setTimeout(() => {
      const allocs = buildAllocation(risk, capital, focus)
      setResult(allocs)
      setLoading(false)
    }, 800)
  }, [risk, capital, focus])

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <div className="border-b border-zinc-800 px-6 py-4 flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
          <ArrowLeft size={16} />
          <span className="text-sm">Back to directory</span>
        </Link>
        <div className="h-4 w-px bg-zinc-700" />
        <h1 className="text-lg font-semibold flex items-center gap-2">
          <Sparkles size={18} className="text-yellow-400" />
          RWA Stack Builder
        </h1>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <p className="text-zinc-400 mb-8 text-sm">
          Tell us your risk profile and capital, and we'll suggest an optimal RWA allocation across protocols.
        </p>

        {/* Risk Profile */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-zinc-300 mb-3">Risk Profile</label>
          <div className="grid grid-cols-3 gap-3">
            {RISK_PROFILES.map(r => (
              <button
                key={r.value}
                onClick={() => setRisk(r.value)}
                className={`p-3 rounded-lg border text-left transition-all ${
                  risk === r.value
                    ? 'border-blue-500 bg-blue-500/10 text-white'
                    : 'border-zinc-700 hover:border-zinc-500 text-zinc-400'
                }`}
              >
                <div className="font-medium text-sm">{r.label}</div>
                <div className="text-xs mt-1 opacity-70 leading-tight">{r.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Capital */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-zinc-300 mb-3">Capital to Deploy</label>
          <div className="flex gap-2 flex-wrap">
            {CAPITAL_OPTIONS.map(c => (
              <button
                key={c.value}
                onClick={() => setCapital(c.value)}
                className={`px-4 py-2 rounded-lg border text-sm transition-all ${
                  capital === c.value
                    ? 'border-blue-500 bg-blue-500/10 text-white'
                    : 'border-zinc-700 hover:border-zinc-500 text-zinc-400'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Focus */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-zinc-300 mb-3">Investor Focus</label>
          <div className="relative">
            <select
              value={focus}
              onChange={e => setFocus(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2.5 text-sm text-white appearance-none focus:border-blue-500 focus:outline-none"
            >
              {FOCUS_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-3 text-zinc-500 pointer-events-none" />
          </div>
        </div>

        {/* Build button */}
        <button
          onClick={build}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <><Loader2 size={16} className="animate-spin" /> Building your stack…</>
          ) : (
            <><Sparkles size={16} /> Build my RWA stack</>
          )}
        </button>

        {/* Result */}
        {result && result.length > 0 && (
          <div className="mt-10">
            <h2 className="text-lg font-semibold mb-4">
              Your Recommended Stack
              <span className="text-zinc-500 font-normal text-sm ml-2">
                for {CAPITAL_OPTIONS.find(c => c.value === capital)?.label} · {risk}
              </span>
            </h2>

            {/* Allocation bar */}
            <div className="flex h-3 rounded-full overflow-hidden mb-6">
              {result.map((a, i) => {
                const colors = ['bg-blue-500', 'bg-emerald-500', 'bg-yellow-500', 'bg-purple-500', 'bg-orange-500']
                return (
                  <div
                    key={a.protocol.id}
                    style={{ width: `${a.pct}%` }}
                    className={`${colors[i]} transition-all`}
                    title={`${a.protocol.name}: ${a.pct}%`}
                  />
                )
              })}
            </div>

            {/* Allocation cards */}
            <div className="space-y-3">
              {result.map((a, i) => {
                const colors = ['border-blue-500/40', 'border-emerald-500/40', 'border-yellow-500/40', 'border-purple-500/40', 'border-orange-500/40']
                const dotColors = ['bg-blue-500', 'bg-emerald-500', 'bg-yellow-500', 'bg-purple-500', 'bg-orange-500']
                return (
                  <div key={a.protocol.id} className={`bg-zinc-900 border ${colors[i]} rounded-lg p-4`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-2.5 h-2.5 rounded-full ${dotColors[i]}`} />
                        <span className="font-medium">{a.protocol.name}</span>
                        <span className="text-xs text-zinc-500">{a.protocol.yield_min}–{a.protocol.yield_max}% APY</span>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold">{a.pct}%</span>
                        <div className="text-xs text-zinc-500">
                          ≈ {fmt(Math.round(capital * a.pct / 100))}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">{a.reason}</p>
                  </div>
                )
              })}
            </div>

            {/* Estimated yield */}
            <div className="mt-6 bg-zinc-900 border border-zinc-700 rounded-lg p-4">
              <div className="text-sm text-zinc-400 mb-1">Estimated blended APY</div>
              <div className="text-3xl font-bold text-emerald-400">
                {(result.reduce((s, a) => s + (a.protocol.yield_min + a.protocol.yield_max) / 2 * a.pct / 100, 0)).toFixed(1)}%
              </div>
              <div className="text-xs text-zinc-500 mt-1">
                Estimated annual yield on {fmt(capital)}: {fmt(Math.round(capital * result.reduce((s, a) => s + (a.protocol.yield_min + a.protocol.yield_max) / 2 * a.pct / 100, 0) / 100))}
              </div>
            </div>

            {/* Compare CTA */}
            <div className="mt-6 text-center">
              <Link
                href={`/compare?ids=${result.map(a => a.protocol.id).join(',')}`}
                className="text-sm text-blue-400 hover:underline"
              >
                Compare these protocols side-by-side →
              </Link>
            </div>
          </div>
        )}

        {result && result.length === 0 && (
          <div className="mt-8 text-center text-zinc-500 text-sm">
            No protocols match your criteria. Try relaxing the investor focus filter.
          </div>
        )}
      </div>
    </main>
  )
}
