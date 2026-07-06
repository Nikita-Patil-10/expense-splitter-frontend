import Avatar from './Avatar'
import { IconArrowRight, IconWallet } from './icons'

export default function BalanceSummary({ balances, settlements }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-[11px] font-medium text-ink/50 uppercase tracking-wider mb-3">
          Net balance
        </h3>
        {balances.length === 0 && (
          <p className="text-sm text-ink/40">Nothing to show yet.</p>
        )}
        <ul className="space-y-2.5">
          {balances.map((b, i) => (
            <li
              key={b.userId}
              className="flex items-center justify-between animate-fade-up"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="flex items-center gap-2.5">
                <Avatar name={b.name} size={28} />
                <span className="text-sm text-ink/80">{b.name}</span>
              </div>
              <span
                className={`text-sm font-mono-num font-medium transition-colors ${
                  b.netBalance > 0 ? 'text-moss'
                  : b.netBalance < 0 ? 'text-rust'
                  : 'text-ink/35'
                }`}
              >
                {b.netBalance > 0 && `+₹${b.netBalance.toFixed(2)}`}
                {b.netBalance < 0 && `−₹${Math.abs(b.netBalance).toFixed(2)}`}
                {b.netBalance === 0 && 'settled'}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="tear-line -mx-6" />

      <div>
        <h3 className="text-[11px] font-medium text-ink/50 uppercase tracking-wider mb-3">
          Settle up
        </h3>
        {settlements.length === 0 && balances.length > 0 && (
          <div className="flex items-center gap-2 text-sm text-moss animate-check-pop">
            <IconWallet width={16} height={16} />
            Everyone's settled up
          </div>
        )}
        {balances.length === 0 && (
          <p className="text-sm text-ink/40">Nothing to show yet.</p>
        )}
        <ul className="space-y-3">
          {settlements.map((s, i) => (
            <li
              key={i}
              className="flex items-center gap-2 text-sm animate-fade-up"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <span className="font-medium text-ink">{s.from}</span>
              <IconArrowRight width={13} height={13} className="text-ink/30 shrink-0" />
              <span className="font-medium text-ink">{s.to}</span>
              <span className="ml-auto font-mono-num text-brassDark font-medium">
                ₹{s.amount.toFixed(2)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
