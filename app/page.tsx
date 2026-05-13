'use client'

import { useState, useMemo } from 'react'
import protocols from '../data/protocols.json'
import ProtocolCard from '../components/ProtocolCard'
import FilterBar from '../components/FilterBar'
import CompareBar from '../components/CompareBar'

export type Protocol = typeof protocols[0]

export default function Home() {
  const [filters, setFilters] = useState({
    category: 'all',
    access: 'all',
    composable: 'all',
    nonUs: false,
    micaReady: false,
  })
  const [search, setSearch] = useState('')
  const [comparing, setComparing] = useState<string[]>([])

  const filtered = useMemo(() => {
    return protocols.filter(p => {
      if (filters.category !== 'all' && p.category !== filters.category) return false
      if (filters.access !== 'all' && p.access_type !== filters.access) return false
      if (filters.composable !== 'all' && p.defi_composable !== filters.composable) return false
      if (filters.nonUs && !p.non_us_friendly) return false
      if (filters.micaReady && !p.mica_ready) return false
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) &&
          !p.tagline.toLowerCase().includes(search.toLowerCase())) return false
      return true
    }).sort((a, b) => b.tvl_usd - a.tvl_usd)
  }, [filters, search])

  const toggleCompare = (id: string) => {
    setComparing(prev =>
      prev.includes(id)
        ? prev.filter(x => x !== id)
        : prev.length < 4 ? [...prev, id] : prev
    )
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      {/* Hero */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-white mb-3">
          RWA Protocol Stack Navigator
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl">
          Compare every major real-world asset protocol — tokenization layer, compliance,
          yield, chain coverage, and DeFi composability. Updated weekly.
        </p>
        <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
          <span>📊 {protocols.length} protocols</span>
          <span>·</span>
          <span>🔄 Data refreshed weekly</span>
          <span>·</span>
          <span>⛓️ 10+ chains covered</span>
        </div>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search protocols..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full max-w-md bg-gray-900 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Filters */}
      <FilterBar filters={filters} onChange={setFilters} />

      {/* Results count */}
      <div className="text-sm text-gray-500 mb-6">
        Showing {filtered.length} of {protocols.length} protocols
        {comparing.length > 0 && (
          <span className="ml-3 text-blue-400">
            · {comparing.length} selected for comparison
          </span>
        )}
      </div>

      {/* Protocol Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(protocol => (
          <ProtocolCard
            key={protocol.id}
            protocol={protocol}
            isComparing={comparing.includes(protocol.id)}
            onToggleCompare={() => toggleCompare(protocol.id)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          <p className="text-lg">No protocols match your filters.</p>
          <button
            onClick={() => { setFilters({ category: 'all', access: 'all', composable: 'all', nonUs: false, micaReady: false }); setSearch('') }}
            className="mt-3 text-blue-400 hover:text-blue-300 text-sm"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Compare bar */}
      {comparing.length > 0 && (
        <CompareBar
          selected={comparing}
          protocols={protocols}
          onRemove={(id) => toggleCompare(id)}
          onClear={() => setComparing([])}
        />
      )}
    </main>
  )
}
