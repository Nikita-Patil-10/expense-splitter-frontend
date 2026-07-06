import { useState } from 'react'
import api from '../api'
import Avatar from './Avatar'
import { IconSpinner } from './icons'

export default function AddExpense({ users, onExpenseAdded }) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [paidById, setPaidById] = useState('')
  const [participantIds, setParticipantIds] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const toggleParticipant = (id) => {
    setParticipantIds((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!description.trim() || !amount || !paidById || participantIds.length === 0) {
      setError('Fill every field and pick at least one participant')
      return
    }
    setLoading(true)
    setError('')
    try {
      await api.post('/expenses', {
        description: description.trim(),
        amount: parseFloat(amount),
        paidById: parseInt(paidById),
        participantIds: participantIds.map(Number),
      })
      setDescription('')
      setAmount('')
      setPaidById('')
      setParticipantIds([])
      onExpenseAdded()
    } catch (err) {
      setError('Could not save the expense — check the backend logs')
    } finally {
      setLoading(false)
    }
  }

  if (users.length === 0) {
    return (
      <p className="text-sm text-ink/45">
        Add at least one person above before logging an expense.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-[1fr_140px] gap-3">
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What was it for? — e.g. Dinner at Truffles"
          className="bg-paper border border-ink/12 rounded-xl px-4 py-2.5 text-sm placeholder:text-ink/35 focus:outline-none focus:border-brass focus:ring-2 focus:ring-brass/20 transition"
        />
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40 text-sm font-mono-num">₹</span>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-paper border border-ink/12 rounded-xl pl-7 pr-3 py-2.5 text-sm font-mono-num placeholder:text-ink/35 focus:outline-none focus:border-brass focus:ring-2 focus:ring-brass/20 transition"
          />
        </div>
      </div>

      <div>
        <label className="text-[11px] font-medium text-ink/50 uppercase tracking-wider">
          Paid by
        </label>
        <div className="mt-2 flex flex-wrap gap-2">
          {users.map((u) => (
            <button
              type="button"
              key={u.id}
              onClick={() => setPaidById(String(u.id))}
              className={`flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full text-sm border transition-all active:scale-95 ${
                paidById === String(u.id)
                  ? 'bg-brass/15 border-brass text-brassDark'
                  : 'bg-paper border-ink/12 text-ink/70 hover:border-ink/25 hover:-translate-y-0.5'
              }`}
            >
              <Avatar name={u.name} size={22} />
              {u.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-[11px] font-medium text-ink/50 uppercase tracking-wider">
          Split between
        </label>
        <div className="mt-2 flex flex-wrap gap-2">
          {users.map((u) => (
            <button
              type="button"
              key={u.id}
              onClick={() => toggleParticipant(u.id)}
              className={`flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full text-sm border transition-all active:scale-95 ${
                participantIds.includes(u.id)
                  ? 'bg-moss/15 border-moss text-moss'
                  : 'bg-paper border-ink/12 text-ink/70 hover:border-ink/25 hover:-translate-y-0.5'
              }`}
            >
              <Avatar name={u.name} size={22} />
              {u.name}
            </button>
          ))}
        </div>
        {participantIds.length > 0 && (
          <p className="mt-2 text-xs text-ink/40 font-mono-num">
            ₹{amount ? (parseFloat(amount) / participantIds.length).toFixed(2) : '0.00'} each
          </p>
        )}
      </div>

      {error && <p className="text-rust text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="flex items-center gap-2 bg-brass text-ink text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-brassDark hover:text-paper active:scale-[0.96] transition disabled:opacity-50"
      >
        {loading && <IconSpinner width={14} height={14} />}
        {loading ? 'Saving…' : 'Log expense'}
      </button>
    </form>
  )
}
