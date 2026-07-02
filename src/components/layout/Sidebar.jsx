import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Upload,
  History,
  FolderOpen,
  Heart,
  Sparkles,
  Package,
  CreditCard,
  Settings,
  HelpCircle,
  ChevronDown,
  X,
  Zap,
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/dashboard' },
  { label: 'Upload Design', icon: Upload, to: '/upload' },
  { label: 'History', icon: History, to: '/history' },
  { label: 'Projects', icon: FolderOpen, to: '/projects' },
  { label: 'Favorites', icon: Heart, to: '/favorites' },
  { label: 'AI Background Generator', icon: Sparkles, to: '/ai-background' },
  { label: 'Resources', icon: Package, to: '/resources' },
  { label: 'Pricing', icon: CreditCard, to: '/pricing' },
  { label: 'Settings', icon: Settings, to: '/settings' },
  { label: 'Help & Support', icon: HelpCircle, to: '/help' },
]

export default function Sidebar({ open, onClose }) {
  const location = useLocation()

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full w-[270px]
          flex flex-col z-30 transition-transform duration-300 ease-in-out
          bg-white/80 backdrop-blur-xl border-r border-slate-200/80 shadow-[12px_0_40px_rgba(15,23,42,0.04)]
          lg:relative lg:translate-x-0 lg:z-auto lg:flex lg:flex-shrink-0
          ${open ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-slate-200/80">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-indigo-500 shadow-lg flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 5.5h4l2.5 7 2.5-7h4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="9" cy="13" r="1.5" fill="white"/>
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 leading-tight">Design Resource</p>
              <p className="text-sm font-semibold text-violet-600 leading-tight">Finder</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <p className="px-5 pt-3 pb-2 text-[11px] font-semibold text-slate-500 uppercase tracking-[0.24em]">
          Workspace
        </p>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 pb-4 space-y-0.5">
          {navItems.map(({ label, icon: Icon, to }) => {
            const isActive = location.pathname === to || (to !== '/dashboard' && location.pathname.startsWith(to))
            return (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary rounded-r-full" />
                )}
                <Icon size={18} className={isActive ? 'text-primary' : 'text-on-surface-variant'} />
                <span className={isActive ? 'text-primary font-semibold' : ''}>{label}</span>
              </NavLink>
            )
          })}
        </nav>

        {/* Upgrade Banner */}
        <div className="mx-3 mb-4 p-4 gradient-upgrade rounded-2xl text-white relative overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-6 translate-x-6" />
          <div className="absolute bottom-0 left-0 w-14 h-14 bg-white/10 rounded-full translate-y-4 -translate-x-4" />
          <div className="relative">
            <div className="flex items-center gap-1.5 mb-1">
              <Zap size={14} className="text-yellow-300" />
              <p className="text-sm font-bold">Upgrade to Pro</p>
            </div>
            <p className="text-xs text-white/80 mb-3 leading-relaxed">
              Unlock unlimited scans, AI backgrounds, and more.
            </p>
            <button className="w-full bg-white text-primary text-xs font-bold py-2 rounded-lg hover:bg-gray-50 transition-colors active:scale-95">
              Upgrade Now
            </button>
          </div>
        </div>

        {/* User */}
        <div className="px-3 pb-5 pt-3 border-t border-slate-200/80">
          <button className="flex items-center gap-3 w-full px-2 py-2 rounded-2xl hover:bg-slate-100 transition-colors group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
              JD
            </div>
            <div className="flex-1 text-left min-w-0">
              <p className="text-sm font-semibold text-on-surface truncate">John Doe</p>
              <p className="text-xs text-on-surface-variant truncate">john.doe@email.com</p>
            </div>
            <ChevronDown size={16} className="text-on-surface-variant group-hover:text-on-surface transition-colors flex-shrink-0" />
          </button>
        </div>
      </aside>
    </>
  )
}
