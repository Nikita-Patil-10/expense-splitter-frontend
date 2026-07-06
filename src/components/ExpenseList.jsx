import Avatar from './Avatar'
import { IconReceipt } from './icons'

export default function ExpenseList({ expenses }) {
  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center text-center py-10 text-ink/35">
        <IconReceipt width={28} height={28} className="mb-2" />
        <p className="text-sm">No entries yet — log your first expense above.</p>
      </div>
    )
  }

  return (
    <ul className="divide-y divide-ink/8">
      {expenses
        .slice()
        .reverse()
        .map((exp) => (
          <li
            key={exp.id}
            className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0 rounded-lg px-2 -mx-2 animate-pop-in animate-highlight-flash transition-colors hover:bg-paper"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Avatar name={exp.paidBy?.name || '?'} size={34} />
              <div className="min-w-0">
                <p className="font-medium text-ink truncate">{exp.description}</p>
                <p className="text-xs text-ink/45 truncate">
                  {exp.paidBy?.name} paid · split with{' '}
                  {exp.participants?.map((p) => p.name).join(', ')}
                </p>
              </div>
            </div>
            <span className="font-mono-num font-medium text-ink shrink-0 pl-3">
              ₹{exp.amount.toFixed(2)}
            </span>
          </li>
        ))}
    </ul>
  )
}
