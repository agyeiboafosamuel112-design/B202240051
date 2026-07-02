import { Construction } from 'lucide-react'

export default function Placeholder({ title }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 fade-in">
      <div className="w-16 h-16 rounded-2xl bg-purple-50 flex items-center justify-center mb-4">
        <Construction size={28} className="text-primary" />
      </div>
      <h2 className="text-xl font-bold text-on-surface mb-2">{title}</h2>
      <p className="text-sm text-on-surface-variant text-center max-w-sm">
        This page is coming soon. The Design Resource Finder is still being built out.
      </p>
    </div>
  )
}
