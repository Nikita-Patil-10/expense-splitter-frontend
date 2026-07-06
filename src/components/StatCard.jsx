import useCountUp from '../hooks/useCountUp'

export default function StatCard({ icon: Icon, label, value, format, delayClass = '' }) {
  const animated = useCountUp(value)
  const display = format ? format(animated) : Math.round(animated)

  return (
    <div
      className={`flex items-center gap-3 px-5 py-4 bg-white/[0.06] border border-white/[0.08] text-paper rounded-2xl animate-fade-up ${delayClass} transition-transform hover:-translate-y-0.5 hover:bg-white/[0.09]`}
    >
      <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
        <Icon width={17} height={17} style={{ color: '#F4F5F1' }} />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wider text-paper/50 leading-none mb-1">{label}</p>
        <p className="font-mono-num text-lg font-medium leading-none truncate">{display}</p>
      </div>
    </div>
  )
}
