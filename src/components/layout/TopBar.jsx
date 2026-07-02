import { ArrowLeft, Zap, Bell, Settings, Menu } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function TopBar({ onMenuClick }) {
  const navigate = useNavigate()
  const location = useLocation()
  const showBack = location.pathname !== '/'

  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-slate-200/80 px-5 lg:px-6 h-14 flex items-center justify-between flex-shrink-0 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        {showBack ? (
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            Back to Dashboard
          </button>
        ) : (
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            Back to Dashboard
          </button>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Credits */}
        <div className="hidden sm:flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
          <Zap size={13} className="text-amber-500" />
          Credits: 120
        </div>

        {/* Upgrade button */}
        <button className="btn-primary flex items-center gap-1.5 py-2 px-3 text-xs">
          <Zap size={13} />
          <span className="hidden sm:inline">Upgrade</span>
        </button>

        {/* Notification */}
        <button className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors" aria-label="Notifications">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full" />
        </button>

        {/* Settings */}
        <button className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors" aria-label="Settings">
          <Settings size={18} />
        </button>
      </div>
    </header>
  )
}
