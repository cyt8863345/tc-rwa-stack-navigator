import { Protocol } from '../app/page'
import { ExternalLink, Plus, Check } from 'lucide-react'

const CATEGORY_LABELS: Record<string, string> = {
  tbills: 'T-Bills',
  mmf: 'Money Market',
  private_credit: 'Private Credit',
  etf: 'ETFs',
  em_credit: 'EM Credit',
  trade_finance: 'Trade Finance',
}

const COMPOSABLE_BADGE: Record<string, { label: string; cls: string }> = {
  high:    { label: '✅ DeFi composable',  cls: 'badge-green' },
  limited: { label: '⚠️ Limited',          cls: 'badge-yellow' },
  none:    { label: '❌ Not composable',   cls: 'badge-red' },
}

const ACCESS_BADGE: Record<string, { label: string; cls: string }> = {
  open:          { label: 'Permissionless', cls: 'badge-green' },
  kyc:           { label: 'KYC',            cls: 'badge-blue' },
  accredited:    { label: 'Accredited',     cls: 'badge-yellow' },
  institutional: { label: 'Institutional',  cls: 'badge-red' },
  mixed:         { label: 'Mixed',          cls: 'badge-blue' },
}

function formatTVL(n: number) {
  if (n >= 1e9) return `$${(n / 1e9).toFixed(1)}B`
  if (n >= 1e6) return `$${(n / 1e6).toFixed(0)}M`
  return `$${(n / 1e3).toFixed(0)}K`
}

function formatYield(min: number, max: number, category: string) {
  if (category === 'etf') return 'Tracks ETF'
  if (min === max) return `~${min}%`
  return `${min}–${max}%`
}

export default function ProtocolCard({
  protocol,
  isComparing,
  onToggleCompare,
}: {
  protocol: Protocol
  isComparing: boolean
  onToggleCompare: () => void
}) {
  const composable = COMPOSABLE_BADGE[protocol.defi_composable]
  const access = ACCESS_BADGE[protocol.access_type]

  return (
    <div className={`protocol-card relative ${protocol.highlight ? 'ring-1 ring-blue-500/30' : ''}`}>
      {protocol.highlight && (
        <div className="absolute top-3 right-3 text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full">
          Featured
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-white text-lg">{protocol.name}</h3>
          <span className="badge badge-gray">{CATEGORY_LABELS[protocol.category]}</span>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-white">{formatTVL(protocol.tvl_usd)}</div>
          <div className="text-xs text-gray-500">TVL</div>
        </div>
      </div>

      {/* Tagline */}
      <p className="text-gray-400 text-sm mb-4 leading-relaxed">{protocol.tagline}</p>

      {/* Key metrics */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gray-800/50 rounded-lg p-2.5">
          <div className="text-xs text-gray-500 mb-1">Yield</div>
          <div className="text-green-400 font-semibold text-sm">
            {formatYield(protocol.yield_min, protocol.yield_max, protocol.category)}
          </div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-2.5">
          <div className="text-xs text-gray-500 mb-1">Min. invest</div>
          <div className="text-white font-semibold text-sm">
            {protocol.min_investment_usd === 0
              ? 'None'
              : protocol.min_investment_usd >= 1e6
                ? `$${(protocol.min_investment_usd / 1e6).toFixed(0)}M`
                : `$${protocol.min_investment_usd.toLocaleString()}`}
          </div>
        </div>
      </div>

      {/* Chains */}
      <div className="mb-3">
        <div className="text-xs text-gray-500 mb-1.5">Chains</div>
        <div className="flex flex-wrap gap-1">
          {protocol.chains.slice(0, 4).map(chain => (
            <span key={chain} className="badge badge-gray">{chain}</span>
          ))}
          {protocol.chains.length > 4 && (
            <span className="badge badge-gray">+{protocol.chains.length - 4}</span>
          )}
        </div>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        <span className={`badge ${composable.cls}`}>{composable.label}</span>
        <span className={`badge ${access.cls}`}>{access.label}</span>
        {protocol.non_us_friendly && <span className="badge badge-green">🌏 Non-US</span>}
        {protocol.mica_ready && <span className="badge badge-blue">🇪🇺 MiCA</span>}
        {!protocol.us_persons && <span className="badge badge-red">No US</span>}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-3 border-t border-gray-800">
        <a
          href={protocol.protocol_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <ExternalLink size={14} />
          Visit
        </a>
        <button
          onClick={onToggleCompare}
          className={`ml-auto flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg transition-all ${
            isComparing
              ? 'bg-blue-600 text-white'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
          }`}
        >
          {isComparing ? <Check size={14} /> : <Plus size={14} />}
          {isComparing ? 'Selected' : 'Compare'}
        </button>
      </div>
    </div>
  )
}
