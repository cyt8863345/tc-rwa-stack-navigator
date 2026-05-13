import { X, ArrowRight } from 'lucide-react'

type Protocol = { id: string; name: string; category: string }

export default function CompareBar({
  selected,
  protocols,
  onRemove,
  onClear,
}: {
  selected: string[]
  protocols: Protocol[]
  onRemove: (id: string) => void
  onClear: () => void
}) {
  const selectedProtocols = selected.map(id => protocols.find(p => p.id === id)!).filter(Boolean)

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 px-6 py-4 z-50">
      <div className="max-w-7xl mx-auto flex items-center gap-4">
        <span className="text-gray-400 text-sm shrink-0">Comparing:</span>
        <div className="flex items-center gap-2 flex-wrap flex-1">
          {selectedProtocols.map(p => (
            <span key={p.id} className="flex items-center gap-1.5 bg-gray-800 text-white text-sm px-3 py-1.5 rounded-lg">
              {p.name}
              <button onClick={() => onRemove(p.id)} className="text-gray-400 hover:text-white ml-1">
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button onClick={onClear} className="text-sm text-gray-500 hover:text-white transition-colors">
            Clear
          </button>
          <a
            href={`/compare?ids=${selected.join(',')}`}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm px-4 py-2 rounded-lg transition-colors"
          >
            Compare {selected.length} protocols
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </div>
  )
}
