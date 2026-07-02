import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Type,
  Palette,
  Layers,
  TrendingUp,
  RotateCcw,
  ChevronDown,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Sliders,
  CheckCircle2,
  Share2,
  Monitor,
  Smartphone,
} from 'lucide-react'
import StatCard from '../components/ui/StatCard'
import MatchBadge from '../components/ui/MatchBadge'
import {
  stats,
  detectedFonts,
  colorPalette,
  designAnalysis,
  detectedResources,
  webSources,
  aiBackgrounds,
} from '../data/mockData'

// Resource shape mini illustrations
function ResourceShape({ shape, color }) {
  const base = 'flex items-center justify-center w-full h-full'
  switch (shape) {
    case 'cross':
      return (
        <div className={base}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <line x1="5" y1="16" x2="27" y2="16" stroke={color} strokeWidth="3" strokeLinecap="round"/>
            <line x1="16" y1="5" x2="16" y2="27" stroke={color} strokeWidth="3" strokeLinecap="round"/>
            <line x1="8" y1="8" x2="11" y2="11" stroke={color} strokeWidth="2" strokeLinecap="round"/>
            <line x1="21" y1="21" x2="24" y2="24" stroke={color} strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
      )
    case 'circle':
      return (
        <div className={base}>
          <div className="w-10 h-10 rounded-full" style={{ background: `radial-gradient(circle at 35% 35%, ${color}cc, ${color})` }} />
        </div>
      )
    case 'dots':
      return (
        <div className={base}>
          <div className="grid grid-cols-3 gap-1.5">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
            ))}
          </div>
        </div>
      )
    case 'wave':
      return (
        <div className={base}>
          <svg width="48" height="24" viewBox="0 0 48 24" fill="none">
            <path d="M2 12 Q8 4 14 12 Q20 20 26 12 Q32 4 38 12 Q44 20 50 12" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none"/>
          </svg>
        </div>
      )
    case 'lightning':
      return (
        <div className={base}>
          <svg width="24" height="32" viewBox="0 0 24 32" fill="none">
            <path d="M14 2L2 18h10l-2 12 12-18H12L14 2z" fill={color}/>
          </svg>
        </div>
      )
    case 'figure':
      return (
        <div className={base}>
          <svg width="28" height="32" viewBox="0 0 28 32" fill="none">
            <circle cx="14" cy="5" r="4" fill={color}/>
            <path d="M6 14c0-4.4 3.6-8 8-8s8 3.6 8 8v8H6v-8z" fill={color}/>
            <path d="M8 22l-3 8M20 22l3 8" stroke={color} strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
      )
    default:
      return <div className={`${base} bg-surface-low rounded-lg`} />
  }
}

const analysisIcons = {
  style: Monitor,
  layoutType: Layers,
  typographyHierarchy: Type,
  moodTone: Smartphone,
  audience: TrendingUp,
}

const analysisLabels = {
  style: 'Design Style',
  layoutType: 'Layout Type',
  typographyHierarchy: 'Typography Hierarchy',
  moodTone: 'Mood & Tone',
  audience: 'Audience',
}

const resourceCategories = ['All', 'Icons', 'Illustrations', 'Vectors']

export default function Dashboard() {
  const navigate = useNavigate()
  const [resourceFilter, setResourceFilter] = useState('All')
  const [selectedBg, setSelectedBg] = useState(null)
  const [showAllFonts, setShowAllFonts] = useState(false)

  const visibleFonts = showAllFonts ? detectedFonts : detectedFonts.slice(0, 3)
  const filteredResources = resourceFilter === 'All'
    ? detectedResources
    : detectedResources.filter(r => r.category === resourceFilter)

  return (
    <div className="p-5 lg:p-6 space-y-5 fade-in">
      <section className="rounded-[24px] border border-slate-200/80 bg-white p-5 lg:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
              <Sparkles size={13} />
              AI insights are ready
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">Your latest design analysis looks sharp.</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              The dashboard now highlights the strongest matches, visual cues, and reusable resources in a cleaner, more modern layout.
            </p>
          </div>
          <button className="btn-primary w-full lg:w-auto">Open full report</button>
        </div>
      </section>

      {/* Stats Row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Fonts Found" value={stats.fontsFound} icon={Type} iconBg="bg-purple-50" link="View all fonts →" />
        <StatCard label="Colors Extracted" value={stats.colorsExtracted} icon={Palette} iconBg="bg-pink-50" link="View palette →" />
        <StatCard label="Resources Found" value={stats.resourcesFound} icon={Layers} iconBg="bg-blue-50" link="View all →" />
        <StatCard
          label="Match Score"
          value={`${stats.matchScore}%`}
          icon={TrendingUp}
          iconBg="bg-amber-50"
          special={stats.matchLabel}
        />
      </div>

      {/* Main 3-col layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

        {/* LEFT column — upload + quick analysis */}
        <div className="lg:col-span-3 space-y-4">
          {/* Upload card */}
          <div className="card p-4 space-y-3">
            <button
              onClick={() => navigate('/upload')}
              className="w-full border-2 border-dashed border-purple-200 rounded-xl p-5 flex flex-col items-center gap-2 hover:border-primary hover:bg-purple-50/50 transition-all duration-200 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-on-surface">Drag & drop your design here</p>
                <p className="text-xs text-on-surface-variant">or click to upload</p>
              </div>
              <p className="text-xs text-on-surface-variant">JPG, PNG, WEBP or PDF (Max 25MB)</p>
            </button>

            {/* Uploaded preview */}
            <div>
              <p className="text-xs font-semibold text-on-surface mb-2">Uploaded Design</p>
              <div className="relative rounded-lg overflow-hidden">
                <div className="w-full h-28 bg-gradient-to-br from-pink-600 via-purple-700 to-black flex items-end p-3">
                  <div>
                    <p className="text-white font-black text-sm leading-tight">SHAPE YOUR BODY</p>
                    <p className="text-purple-200 text-xs">SHAPE YOUR LIFE</p>
                  </div>
                </div>
                <p className="text-xs text-on-surface-variant mt-1.5 truncate">fitness_banner.png</p>
              </div>
            </div>
          </div>

          {/* Quick Analysis */}
          <div className="card p-4">
            <p className="text-sm font-semibold text-on-surface mb-3">Quick Analysis</p>
            <div className="space-y-2.5">
              {[
                { label: 'Fonts detected', value: 4 },
                { label: 'Colors extracted', value: 6 },
                { label: 'Resources found', value: 12 },
                { label: 'Text blocks', value: 7 },
                { label: 'Objects & elements', value: 9 },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-success flex-shrink-0" />
                    <span className="text-xs text-on-surface-variant">{item.label}</span>
                  </div>
                  <span className="text-xs font-semibold text-on-surface">{item.value}</span>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl gradient-purple text-white text-xs font-semibold hover:opacity-90 transition-opacity active:scale-95">
              <RotateCcw size={13} />
              Re-analyze Design
            </button>
          </div>
        </div>

        {/* CENTER column — fonts + resources */}
        <div className="lg:col-span-6 space-y-4">

          {/* Detected Fonts */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-on-surface">Detected Fonts</h2>
              <a href="#" className="text-xs font-semibold text-primary hover:text-primary-dark flex items-center gap-1 transition-colors">
                View All <ArrowRight size={13} />
              </a>
            </div>
            <div className="space-y-3">
              {visibleFonts.map(font => (
                <div key={font.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all group">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0 border border-slate-200">
                    <span className="text-xl font-bold text-on-surface" style={{ fontFamily: font.name }}>Aa</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                      <p className="text-sm font-semibold text-on-surface">{font.name}</p>
                      <MatchBadge score={font.matchScore} size="sm" />
                    </div>
                    <p className="text-xs text-on-surface-variant truncate">{font.sample}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="chip bg-surface-low text-on-surface-variant border border-gray-100 text-xs">{font.license}</span>
                    <button className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-purple-50 transition-colors opacity-0 group-hover:opacity-100">
                      <ExternalLink size={13} />
                    </button>
                    <button className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-purple-50 transition-colors opacity-0 group-hover:opacity-100">
                      <Share2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowAllFonts(!showAllFonts)}
              className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
            >
              {showAllFonts ? 'Show fewer fonts' : 'Show similar fonts'}
              <ChevronDown size={14} className={`transition-transform ${showAllFonts ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Detected Resources */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-on-surface">
                Detected Resources ({detectedResources.length})
              </h2>
              <a href="#" className="text-xs font-semibold text-primary hover:text-primary-dark flex items-center gap-1 transition-colors">
                View All <ArrowRight size={13} />
              </a>
            </div>

            {/* Filter chips */}
            <div className="flex gap-2 mb-4 flex-wrap">
              {resourceCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setResourceFilter(cat)}
                  className={`chip text-xs font-medium border transition-all duration-150 ${
                    resourceFilter === cat
                      ? 'bg-primary text-white border-primary'
                      : 'bg-white text-on-surface-variant border-gray-200 hover:border-primary hover:text-primary'
                  }`}
                >
                  {cat === 'All' ? 'All' : `${cat} (${detectedResources.filter(r => r.category === cat).length})`}
                </button>
              ))}
            </div>

            {/* Resource grid */}
            <div className="grid grid-cols-4 gap-3">
              {filteredResources.map(resource => (
                <div key={resource.id} className="flex flex-col items-center gap-1.5 group cursor-pointer">
                  <div className="w-full aspect-square bg-slate-100 rounded-xl flex items-center justify-center relative overflow-hidden group-hover:bg-purple-50 transition-colors border border-slate-200 group-hover:border-purple-200">
                    <ResourceShape shape={resource.shape} color={resource.color} />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors rounded-xl" />
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-medium text-on-surface truncate w-full">{resource.name}</p>
                    <p className="text-xs text-on-surface-variant">{resource.source}</p>
                    <span className={`chip text-xs mt-0.5 ${
                      resource.license === 'Free'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}>
                      {resource.license}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT column — color palette + design analysis + web sources */}
        <div className="lg:col-span-3 space-y-4">

          {/* Color Palette */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold text-on-surface uppercase tracking-wider">Color Palette</h2>
              <a href="#" className="text-xs font-semibold text-primary hover:text-primary-dark flex items-center gap-1 transition-colors">
                View Full <ArrowRight size={12} />
              </a>
            </div>
            <div className="flex gap-1.5 flex-wrap mb-3">
              {colorPalette.map((color, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-lg border-2 border-white shadow-sm cursor-pointer hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
            <div className="space-y-0.5">
              {colorPalette.map((color, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: color }} />
                  <span className="text-xs text-on-surface-variant font-mono">{color}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Design Analysis */}
          <div className="card p-4">
            <h2 className="text-xs font-semibold text-on-surface uppercase tracking-wider mb-3">Design Analysis</h2>
            <div className="space-y-3">
              {Object.entries(designAnalysis).map(([key, value]) => {
                const Icon = analysisIcons[key] || Layers
                return (
                  <div key={key} className="flex gap-2.5">
                    <div className="w-5 h-5 rounded-md bg-purple-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={11} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-on-surface-variant uppercase tracking-wider leading-none mb-0.5">
                        {analysisLabels[key]}
                      </p>
                      <p className="text-xs font-semibold text-on-surface leading-snug">{value}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Web Sources */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold text-on-surface uppercase tracking-wider">Web Sources</h2>
              <a href="#" className="text-xs font-semibold text-primary hover:text-primary-dark flex items-center gap-1 transition-colors">
                View All <ArrowRight size={12} />
              </a>
            </div>
            <div className="space-y-2.5">
              {webSources.map(source => (
                <div key={source.id} className="flex items-center gap-2.5 group cursor-pointer hover:bg-slate-50 rounded-lg p-1.5 -mx-1.5 transition-colors border border-transparent hover:border-slate-200">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                    style={{ backgroundColor: source.color }}
                  >
                    {source.initial}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-on-surface">{source.name}</p>
                    <p className="text-xs text-on-surface-variant truncate">{source.description}</p>
                  </div>
                  <span className="text-xs font-semibold text-success flex-shrink-0">Match {source.match}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Background Recreation */}
      <div className="card p-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-sm font-semibold text-on-surface">AI Background Recreation</h2>
              <span className="chip bg-amber-50 text-amber-700 border border-amber-200 text-xs">Original not found</span>
            </div>
            <p className="text-xs text-on-surface-variant mb-4">
              We couldn't find the exact background. Here are AI generated similar backgrounds for you.
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {aiBackgrounds.map(bg => (
                <button
                  key={bg.id}
                  onClick={() => setSelectedBg(bg.id)}
                  className={`aspect-video rounded-xl bg-gradient-to-br ${bg.gradient} relative overflow-hidden transition-all duration-200 hover:scale-105 ${
                    selectedBg === bg.id ? 'ring-2 ring-primary ring-offset-2' : ''
                  }`}
                  title={bg.label}
                >
                  {selectedBg === bg.id && (
                    <div className="absolute inset-0 flex items-center justify-center bg-primary/20">
                      <CheckCircle2 size={16} className="text-white drop-shadow" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="flex sm:flex-col gap-2 flex-shrink-0">
            <button className="btn-primary flex items-center gap-1.5 text-xs py-2.5 whitespace-nowrap">
              <Sparkles size={14} />
              Generate More
            </button>
            <button className="btn-ghost flex items-center gap-1.5 text-xs py-2.5 whitespace-nowrap">
              <Sliders size={14} />
              Customize
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}
