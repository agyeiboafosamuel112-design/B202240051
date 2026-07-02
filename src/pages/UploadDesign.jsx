import { useState, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CloudUpload,
  X,
  CheckCircle2,
  Circle,
  Loader2,
  History,
  Plus,
  Image,
} from 'lucide-react'
import { recentlyAnalyzed } from '../data/mockData'

const STAGES = [
  { id: 'fonts', label: 'Fonts identification starting...' },
  { id: 'colors', label: 'Extracting color palette' },
  { id: 'resources', label: 'Searching web resources' },
]

function RecentCard({ item, isNew }) {
  if (isNew) {
    return (
      <div className="flex flex-col items-center gap-2 cursor-pointer group">
        <div className="w-full aspect-video rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center bg-surface-low group-hover:border-primary group-hover:bg-purple-50/50 transition-all">
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-8 h-8 rounded-full bg-gray-200 group-hover:bg-purple-100 flex items-center justify-center transition-colors">
              <Plus size={16} className="text-on-surface-variant group-hover:text-primary transition-colors" />
            </div>
            <span className="text-xs font-medium text-on-surface-variant group-hover:text-primary transition-colors">New Upload</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-1.5 cursor-pointer group">
      <div className={`w-full aspect-video rounded-xl overflow-hidden bg-gradient-to-br ${item.gradient} relative`}>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
        <div className="absolute bottom-1.5 left-1.5 right-1.5">
          <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white/60 rounded-full w-3/4" />
          </div>
        </div>
      </div>
      <p className="text-xs font-medium text-on-surface truncate group-hover:text-primary transition-colors">{item.name}</p>
      <p className="text-xs text-on-surface-variant">Analyzed {item.analyzedAgo}</p>
    </div>
  )
}

export default function UploadDesign() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [currentStage, setCurrentStage] = useState(0)
  const [completedStages, setCompletedStages] = useState([])
  const [done, setDone] = useState(false)

  const simulateUpload = useCallback((file) => {
    setUploadedFile(file)
    setUploading(true)
    setUploadProgress(0)
    setCurrentStage(0)
    setCompletedStages([])
    setDone(false)

    // Simulate progress
    let progress = 0
    const progressInterval = setInterval(() => {
      progress += Math.random() * 8 + 3
      if (progress >= 100) {
        progress = 100
        clearInterval(progressInterval)
        setTimeout(() => runAnalysisStages(), 300)
      }
      setUploadProgress(Math.min(Math.round(progress), 100))
    }, 150)
  }, [])

  const runAnalysisStages = () => {
    let stage = 0
    const advance = () => {
      if (stage >= STAGES.length) {
        setDone(true)
        setTimeout(() => navigate('/dashboard'), 1500)
        return
      }
      setCurrentStage(stage)
      setTimeout(() => {
        setCompletedStages(prev => [...prev, STAGES[stage].id])
        stage++
        setTimeout(advance, 400)
      }, 1200)
    }
    advance()
  }

  const handleFile = (file) => {
    if (!file) return
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
    if (!validTypes.includes(file.type)) {
      alert('Please upload a JPG, PNG, WEBP, or PDF file.')
      return
    }
    if (file.size > 25 * 1024 * 1024) {
      alert('File size must be under 25MB.')
      return
    }
    simulateUpload(file)
  }

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    handleFile(file)
  }, [])

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = () => setDragOver(false)

  const cancelUpload = () => {
    setUploading(false)
    setUploadedFile(null)
    setUploadProgress(0)
    setCurrentStage(0)
    setCompletedStages([])
    setDone(false)
  }

  const getStageIcon = (stageId, idx) => {
    if (completedStages.includes(stageId)) {
      return <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
    }
    if (STAGES[currentStage]?.id === stageId && uploading && uploadProgress === 100) {
      return <Loader2 size={16} className="text-primary flex-shrink-0 animate-spin" />
    }
    return <Circle size={16} className="text-on-surface-variant/40 flex-shrink-0" />
  }

  return (
    <div className="p-5 lg:p-6 fade-in">
      {/* Page header */}
      <section className="mb-6 rounded-[24px] border border-slate-200/80 bg-white p-5 lg:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
              <Plus size={13} />
              Smart upload flow
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">Analyze Your Design</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600 max-w-2xl">
              Upload your artwork to instantly extract color palettes, identify fonts, and discover design resources in a cleaner workflow.
            </p>
          </div>
          <button className="btn-ghost w-full lg:w-auto">View examples</button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

        {/* Upload zone */}
        <div className="lg:col-span-8">
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => !uploading && fileInputRef.current?.click()}
            className={`
              relative w-full rounded-[24px] border-2 transition-all duration-200 cursor-pointer
              flex flex-col items-center justify-center min-h-[340px] overflow-hidden bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]
              ${uploading
                ? 'border-slate-200 cursor-default bg-slate-50'
                : dragOver
                ? 'border-violet-400 bg-violet-50 shadow-[0_20px_60px_rgba(124,58,237,0.16)]'
                : 'border-dashed border-violet-200 hover:border-violet-400 hover:bg-violet-50/60'
              }
            `}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.webp,.pdf"
              className="hidden"
              onChange={e => handleFile(e.target.files?.[0])}
            />

            {!uploading ? (
              <div className="flex flex-col items-center gap-3 p-8 text-center select-none">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 ${dragOver ? 'bg-purple-200' : 'bg-purple-100'}`}>
                  <CloudUpload
                    size={36}
                    className={`transition-colors ${dragOver ? 'text-primary' : 'text-primary/70'}`}
                  />
                </div>
                <div>
                  <p className="text-lg font-semibold text-on-surface">
                    {dragOver ? 'Drop it here!' : 'Drag & drop your design here'}
                  </p>
                  <p className="text-sm text-on-surface-variant mt-1">or click to browse your computer</p>
                </div>
                <div className="flex items-center gap-2 mt-1 flex-wrap justify-center">
                  {['JPG', 'PNG', 'WEBP', 'PDF'].map(ext => (
                    <span key={ext} className="chip bg-surface-low text-on-surface-variant border border-gray-200 text-xs font-medium">
                      {ext}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-on-surface-variant/70 mt-1">Maximum file size: 25MB</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center">
                  <Image size={36} className="text-primary" />
                </div>
                <div>
                  <p className="text-base font-semibold text-on-surface">
                    {done ? 'Analysis complete!' : uploadProgress < 100 ? 'Uploading...' : 'Analyzing your design...'}
                  </p>
                  <p className="text-sm text-on-surface-variant mt-1 truncate max-w-xs">
                    {uploadedFile?.name}
                  </p>
                </div>
                {done && (
                  <div className="flex items-center gap-2 text-success font-semibold text-sm">
                    <CheckCircle2 size={18} />
                    Redirecting to dashboard...
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Upload progress panel */}
        <div className="lg:col-span-4 space-y-4">
          {uploading && (
            <div className="card p-4 fade-in">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm font-semibold text-on-surface">
                    {uploadProgress < 100 ? 'Uploading Design...' : 'Processing...'}
                  </p>
                  <p className="text-xs text-primary font-bold mt-0.5">{uploadProgress}%</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="relative h-2 bg-surface-low rounded-full overflow-hidden mb-3">
                <div
                  className="absolute inset-y-0 left-0 gradient-purple rounded-full transition-all duration-200 shimmer"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>

              {/* File info */}
              <div className="flex items-center gap-2.5 bg-surface-low rounded-xl p-3">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0 border border-gray-100">
                  <Image size={14} className="text-on-surface-variant" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-on-surface truncate">{uploadedFile?.name}</p>
                  <p className="text-xs text-on-surface-variant">
                    {uploadedFile ? `${(uploadedFile.size / 1024 / 1024).toFixed(1)} MB` : '—'}
                  </p>
                </div>
                <button
                  onClick={cancelUpload}
                  className="p-1 rounded-md text-on-surface-variant hover:text-red-500 hover:bg-red-50 transition-colors"
                  aria-label="Cancel"
                >
                  <X size={14} />
                </button>
              </div>
            </div>
          )}

          {/* Analysis status */}
          {uploadProgress === 100 && (
            <div className="card p-4 fade-in">
              <p className="text-sm font-semibold text-on-surface mb-3">Analysis Status</p>
              <div className="space-y-3">
                {STAGES.map((stage, idx) => (
                  <div key={stage.id} className="flex items-center gap-2.5">
                    {getStageIcon(stage.id, idx)}
                    <span className={`text-xs font-medium transition-colors ${
                      completedStages.includes(stage.id)
                        ? 'text-on-surface'
                        : STAGES[currentStage]?.id === stage.id
                        ? 'text-primary'
                        : 'text-on-surface-variant/50'
                    }`}>
                      {stage.label}
                    </span>
                  </div>
                ))}
              </div>

              <button
                disabled
                className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-surface-low text-on-surface-variant text-xs font-semibold cursor-not-allowed"
              >
                <Loader2 size={13} className="animate-spin" />
                Wait for Analysis
              </button>
            </div>
          )}

          {/* Hint when nothing uploaded */}
          {!uploading && (
            <div className="card p-4 bg-violet-50/70 border-violet-200">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CloudUpload size={16} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-on-surface mb-1">How it works</p>
                  <ul className="space-y-1.5">
                    {[
                      'Upload any design file',
                      'AI identifies fonts & colors',
                      'Matches similar web resources',
                      'Get actionable insights',
                    ].map((step, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-on-surface-variant">
                        <span className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recently Analyzed */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-on-surface">Recently Analyzed</h2>
          <button
            onClick={() => navigate('/history')}
            className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            <History size={14} />
            View All History
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {recentlyAnalyzed.map(item => (
            <RecentCard key={item.id} item={item} />
          ))}
          <RecentCard isNew />
        </div>
      </div>
    </div>
  )
}
