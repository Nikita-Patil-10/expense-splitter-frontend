import { useEffect, useState, useCallback } from 'react'
import api from './api'
import AddPerson from './components/AddPerson'
import AddExpense from './components/AddExpense'
import ExpenseList from './components/ExpenseList'
import BalanceSummary from './components/BalanceSummary'
import StatCard from './components/StatCard'
import Avatar from './components/Avatar'
import { IconUsers, IconReceipt, IconWallet, IconRefresh, IconSpinner } from './components/icons'

function App() {
  const [users, setUsers] = useState([])
  const [expenses, setExpenses] = useState([])
  const [balances, setBalances] = useState([])
  const [settlements, setSettlements] = useState([])
  const [loadError, setLoadError] = useState(false)
  const [resetting, setResetting] = useState(false)
  const [lastAddedExpenseId, setLastAddedExpenseId] = useState(null)

  const loadAll = useCallback(async () => {
    try {
      const [u, e, b, s] = await Promise.all([
        api.get('/users'),
        api.get('/expenses'),
        api.get('/balances'),
        api.get('/settlements'),
      ])
      setUsers(u.data)
      setExpenses(e.data)
      setBalances(b.data)
      setSettlements(s.data)
      setLoadError(false)
    } catch (err) {
      setLoadError(true)
    }
  }, [])

  useEffect(() => {
    loadAll()
  }, [loadAll])

  const handleExpenseAdded = async () => {
    await loadAll()
  }

  const handleReset = async () => {
    const confirmed = window.confirm(
      'This deletes every person and every expense. Continue?'
    )
    if (!confirmed) return

    setResetting(true)
    try {
      await api.delete('/reset')
      await loadAll()
    } catch (err) {
      setLoadError(true)
    } finally {
      setResetting(false)
    }
  }

  const totalLogged = expenses.reduce((sum, e) => sum + e.amount, 0)
  const outstanding = balances.reduce((sum, b) => sum + Math.abs(b.netBalance), 0) / 2

  return (
    <div className="min-h-screen bg-paper text-ink font-body">
      {/* Passbook cover */}
      <header className="bg-ink text-paper overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 pt-8 pb-6 flex items-start justify-between">
          <div className="animate-fade-up">
            <p className="text-[11px] uppercase tracking-[0.2em] text-brass mb-1">Shared ledger</p>
            <h1 className="font-display text-3xl font-semibold">
              Split<span className="text-brass">Easy</span>
            </h1>
            <p className="text-sm text-paper/50 mt-1">
              Log what's spent, split it fairly, know exactly who owes whom.
            </p>
          </div>
          <button
            onClick={handleReset}
            disabled={resetting}
            className="flex items-center gap-1.5 text-xs font-medium text-paper/60 border border-paper/20 rounded-lg px-3 py-2 hover:border-rust hover:text-rust active:scale-95 transition disabled:opacity-50 shrink-0 animate-fade-up"
          >
            {resetting ? <IconSpinner width={13} height={13} /> : <IconRefresh width={13} height={13} />}
            {resetting ? 'Resetting…' : 'Reset'}
          </button>
        </div>

        {/* Stat strip */}
        <div className="max-w-4xl mx-auto px-6 pb-8 grid grid-cols-3 gap-3">
          <StatCard icon={IconUsers} label="People" value={users.length} delayClass="delay-1" />
          <StatCard icon={IconReceipt} label="Logged" value={totalLogged} format={(v) => `₹${v.toFixed(0)}`} delayClass="delay-2" />
          <StatCard icon={IconWallet} label="Outstanding" value={outstanding} format={(v) => `₹${v.toFixed(0)}`} delayClass="delay-3" />
        </div>
      </header>

      {/* Signature tear-line, transitioning ink header into paper body */}
      <div className="tear-line-inverse bg-paper" />

      <main className="max-w-4xl mx-auto px-6 py-8">
        {loadError && (
          <div className="bg-rust/10 text-rust text-sm rounded-xl px-4 py-3 mb-6 animate-fade-in">
            Couldn't reach the backend. Make sure the Spring Boot server is running
            (or that VITE_API_URL points to your deployed backend).
          </div>
        )}

        <div className="grid md:grid-cols-[1fr_320px] gap-6 items-start">
          {/* Main column */}
          <div className="space-y-6">
            <section className="bg-white rounded-2xl shadow-card p-6 animate-fade-up delay-1 transition-shadow hover:shadow-lift">
              <h2 className="font-display text-lg font-semibold mb-4">People in this ledger</h2>
              <AddPerson onPersonAdded={loadAll} />
              {users.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {users.map((u) => (
                    <span
                      key={u.id}
                      className="flex items-center gap-2 pl-1.5 pr-3 py-1 bg-paper border border-ink/10 rounded-full text-sm text-ink/70 animate-pop-in"
                    >
                      <Avatar name={u.name} size={22} />
                      {u.name}
                    </span>
                  ))}
                </div>
              )}
            </section>

            <section className="bg-white rounded-2xl shadow-card p-6 animate-fade-up delay-2 transition-shadow hover:shadow-lift">
              <h2 className="font-display text-lg font-semibold mb-4">New entry</h2>
              <AddExpense users={users} onExpenseAdded={handleExpenseAdded} />
            </section>

            <section className="bg-white rounded-2xl shadow-card p-6 animate-fade-up delay-3 transition-shadow hover:shadow-lift">
              <h2 className="font-display text-lg font-semibold mb-1">Ledger</h2>
              <p className="text-xs text-ink/40 mb-2">Most recent first</p>
              <ExpenseList expenses={expenses} />
            </section>
          </div>

          {/* Sidebar */}
          <aside className="md:sticky md:top-6 bg-white rounded-2xl shadow-card p-6 animate-fade-up delay-2 transition-shadow hover:shadow-lift">
            <BalanceSummary balances={balances} settlements={settlements} />
          </aside>
        </div>
      </main>

      <footer className="text-center text-xs text-ink/35 py-8">
        Built by Nikita P.
      </footer>
    </div>
  )
}

export default App
