type Filters = {
  category: string
  access: string
  composable: string
  nonUs: boolean
  micaReady: boolean
}

const CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'tbills', label: 'T-Bills' },
  { value: 'mmf', label: 'Money Market' },
  { value: 'private_credit', label: 'Private Credit' },
  { value: 'etf', label: 'ETFs' },
  { value: 'em_credit', label: 'EM Credit' },
  { value: 'trade_finance', label: 'Trade Finance' },
]

const ACCESS = [
  { value: 'all', label: 'All access' },
  { value: 'open', label: 'Permissionless' },
  { value: 'kyc', label: 'KYC' },
  { value: 'accredited', label: 'Accredited' },
  { value: 'institutional', label: 'Institutional' },
]

const COMPOSABLE = [
  { value: 'all', label: 'All' },
  { value: 'high', label: 'High composability' },
  { value: 'limited', label: 'Limited' },
  { value: 'none', label: 'Not composable' },
]

export default function FilterBar({ filters, onChange }: { filters: Filters; onChange: (f: Filters) => void }) {
  const set = (key: keyof Filters, value: string | boolean) =>
    onChange({ ...filters, [key]: value })

  return (
    <div className="flex flex-wrap gap-4 mb-5 pb-5 border-b border-gray-800">
      {/* Category */}
      <div>
        <div className="text-xs text-gray-500 mb-2">Category</div>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map(c => (
            <button
              key={c.value}
              onClick={() => set('category', c.value)}
              className={`filter-btn ${filters.category === c.value ? 'filter-btn-active' : ''}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Access */}
      <div>
        <div className="text-xs text-gray-500 mb-2">Access</div>
        <div className="flex flex-wrap gap-1.5">
          {ACCESS.map(a => (
            <button
              key={a.value}
              onClick={() => set('access', a.value)}
              className={`filter-btn ${filters.access === a.value ? 'filter-btn-active' : ''}`}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* DeFi composability */}
      <div>
        <div className="text-xs text-gray-500 mb-2">DeFi composability</div>
        <div className="flex flex-wrap gap-1.5">
          {COMPOSABLE.map(c => (
            <button
              key={c.value}
              onClick={() => set('composable', c.value)}
              className={`filter-btn ${filters.composable === c.value ? 'filter-btn-active' : ''}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div>
        <div className="text-xs text-gray-500 mb-2">Flags</div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => set('nonUs', !filters.nonUs)}
            className={`filter-btn ${filters.nonUs ? 'filter-btn-active' : ''}`}
          >
            🌏 Non-US friendly
          </button>
          <button
            onClick={() => set('micaReady', !filters.micaReady)}
            className={`filter-btn ${filters.micaReady ? 'filter-btn-active' : ''}`}
          >
            🇪🇺 MiCA ready
          </button>
        </div>
      </div>
    </div>
  )
}
