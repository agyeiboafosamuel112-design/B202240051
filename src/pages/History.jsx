import { useState } from 'react'
import { Search, SlidersHorizontal, Trash2, Type, Layers, CheckCircle2, Plus } from 'lucide-react'
import { historyItems } from '../data/mockData'

const categories = ['All History', 'Ad Banners', 'UI Components', 'Logos', 'Illustrations', 'Web Layouts']

// Small preview card gradient background
function DesignPreview({ item }) {
  return (
    <div className={`w-full h-full bg-gradient-to-br ${item.gradient} flex items-center justify-center p-3`}>
      <p className="text-white font-black text-xs text-center leading-tight drop-shadow-sm opacity-90">
        {item.bgLabel}
      </p>
    </div>
  )
}

function HistoryCard({ item }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="bg-white rounded-xl border border-slate-200 overflow-hidden fade-in transition-all duration-200 hover:shadow-lg hover:shadow-purple-100 hover:-translate-y-1 cursor-pointer"
      style={{boxShadow: '0 2px 12px 0 rgba(15,23,42,0.08)'}}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Thumbnail */}
      <div className="relative h-44 overflow-hidden">
        <DesignPreview item={item} />

        {/* Match badge */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-white/95 backdrop-blur-sm text-on-surface text-xs font-semibold px-2 py-1 rounded-full shadow-sm">
          <CheckCircle2 size={12} className="text-success" />
          {item.matchScore}% Match
        </div>

        {/* Delete button - appears on hover */}
        <button
          className={`absolute top-2.5 left-2.5 p-1.5 bg-white/90 backdrop-blur-sm rounded-lg text-red-400 hover:text-red-600 hover:bg-white transition-all duration-150 ${
            hovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'
          }`}
          aria-label="Delete"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* Card body */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-on-surface truncate">{item.name}</p>
            <p className="text-xs text-on-surface-variant mt-0.5">Analyzed {item.analyzedDate}</p>
          </div>
          <button className="p-1.5 rounded-lg text-on-surface-variant hover:text-red-500 hover:bg-red-50 transition-colors flex-shrink-0">
            <Trash2 size={14} />
          </button>
        </div>

        {/* Color palette */}
        <div>
          <p className="text-xs text-on-surface-variant mb-1.5">Detected Palette</p>
          <div className="flex items-center gap-1.5">
            {item.palette.map((color, i) => (
              <div
                key={i}
                className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
            {item.extraColors > 0 && (
              <span className="w-6 h-6 rounded-full bg-surface-low border-2 border-white flex items-center justify-center text-xs text-on-surface-variant font-medium shadow-sm">
                +{item.extraColors}
              </span>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 pt-1 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
            <Type size={12} className="text-primary" />
            <span className="font-medium">{item.fonts} Fonts</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
            <Layers size={12} className="text-primary" />
            <span className="font-medium">{item.assets} Assets</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function History() {
  const [activeCategory, setActiveCategory] = useState('All History')
  const [searchQuery, setSearchQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(6)

  const filtered = historyItems.filter(item => {
    const matchesCategory = activeCategory === 'All History' || item.category === activeCategory
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const visible = filtered.slice(0, visibleCount)
  const hasMore = filtered.length > visibleCount

  return (
    <div className="p-5 lg:p-6 fade-in min-h-full bg-slate-100">

      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Analysis History</h1>
          <p className="text-sm text-on-surface-variant mt-1">Browse and manage your previously analyzed design resources.</p>
        </div>

        {/* Search + filter */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" />
            <input
              type="text"
              placeholder="Search by design name, font, or color..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl w-64 lg:w-72 placeholder:text-slate-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all shadow-sm"
            />
          </div>
          <button className="flex items-center gap-1.5 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-on-surface-variant hover:border-primary hover:text-primary transition-colors">
            <SlidersHorizontal size={15} />
            Filters
          </button>
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1 no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-150 ${
              activeCategory === cat
                ? 'bg-primary text-white border-primary shadow-sm'
                : 'bg-white text-on-surface-variant border-gray-200 hover:border-primary hover:text-primary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {visible.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visible.map(item => (
              <HistoryCard key={item.id} item={item} />
            ))}
          </div>

          {/* Footer */}
          <div className="mt-8 text-center space-y-4">
            <p className="text-sm text-on-surface-variant">
              Showing {visible.length} of {filtered.length} analyses
            </p>
            {hasMore && (
              <button
                onClick={() => setVisibleCount(v => v + 6)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full text-sm font-semibold text-primary hover:border-primary hover:bg-purple-50 transition-all duration-150"
              >
                Load More History
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-surface-low rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Search size={24} className="text-on-surface-variant" />
          </div>
          <p className="text-base font-semibold text-on-surface mb-1">No results found</p>
          <p className="text-sm text-on-surface-variant">Try adjusting your search or filters</p>
        </div>
      )}

      {/* Floating action button (mobile) */}
      <button
        className="fixed bottom-6 right-6 lg:hidden w-14 h-14 gradient-purple rounded-full shadow-lg shadow-purple-300 flex items-center justify-center text-white hover:opacity-90 active:scale-95 transition-all"
        aria-label="New upload"
      >
        <Plus size={22} />
      </button>
    </div>
  )
}
