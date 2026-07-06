import { useState } from 'react'
import api from '../api'
import { IconPlus, IconSpinner } from './icons'

export default function AddPerson({ onPersonAdded }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Enter a name first')
      return
    }
    setLoading(true)
    setError('')
    try {
      await api.post('/users', { name: name.trim() })
      setName('')
      onPersonAdded()
    } catch (err) {
      setError('Could not add person — is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Add someone to the ledger — e.g. Priya"
        className="flex-1 bg-paper border border-ink/12 rounded-xl px-4 py-2.5 text-sm placeholder:text-ink/35 focus:outline-none focus:border-brass focus:ring-2 focus:ring-brass/20 transition"
      />
      <button
        type="submit"
        disabled={loading}
        className="flex items-center gap-1.5 bg-ink text-paper text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-ink/90 active:scale-[0.96] transition disabled:opacity-50"
      >
        {loading ? <IconSpinner width={14} height={14} /> : <IconPlus width={15} height={15} />}
        {loading ? 'Adding…' : 'Add'}
      </button>
      {error && <p className="text-rust text-xs absolute mt-11">{error}</p>}
    </form>
  )
}
