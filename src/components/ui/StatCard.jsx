export default function StatCard({ label, value, icon: Icon, iconBg, link, special }) {
  return (
    <div className="card card-hover p-5 flex flex-col gap-3 fade-in border-slate-200">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider leading-tight">
            {label}
          </p>
          {special ? (
            <div className="mt-2">
              <span className="text-3xl font-bold text-slate-800">{value}</span>
              <p className="text-xs font-semibold text-emerald-600 mt-1">{special}</p>
            </div>
          ) : (
            <p className="text-3xl font-bold text-slate-800 mt-2">{value}</p>
          )}
        </div>
        {Icon && (
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ml-3 ${iconBg || 'bg-purple-50'}`}>
            <Icon size={22} className="text-purple-600" />
          </div>
        )}
      </div>
      {link && (
        <a
          href="#"
          className="text-xs font-semibold text-purple-600 hover:text-purple-800 transition-colors flex items-center gap-1 group pt-1 border-t border-slate-100"
        >
          {link}
          <span className="group-hover:translate-x-0.5 transition-transform inline-block">→</span>
        </a>
      )}
    </div>
  )
}
