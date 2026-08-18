import { useTrades } from '../../context/TradesContext.jsx'
import { fmtMoney } from '../../lib/format.js'

export default function StatsRow() {
  const { stats } = useTrades()

  const pf = Number.isFinite(stats.profitFactor) ? stats.profitFactor.toFixed(2) : '∞'
  const rr = stats.avgLoss ? (stats.avgWin / stats.avgLoss).toFixed(2) : '—'

  const cards = [
    { label: 'Net P&L', value: fmtMoney(stats.netPnl), tone: stats.netPnl >= 0 ? 'profit' : 'loss' },
    { label: 'Win Rate', value: `${stats.winRate}%`, bar: stats.winRate },
    { label: 'Profit Factor', value: pf },
    { label: 'Total Trades', value: String(stats.total) },
    { label: 'Avg Win / Loss', value: rr === '—' ? '—' : `${rr}R` },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
      {cards.map((s) => (
        <div key={s.label} className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-muted">{s.label}</p>
          <p
            className={`mt-2 text-2xl font-bold ${
              s.tone === 'profit' ? 'text-profit' : s.tone === 'loss' ? 'text-loss' : 'text-ink'
            }`}
          >
            {s.value}
          </p>
          {s.bar != null && (
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
              <div className="h-full rounded-full bg-profit" style={{ width: `${s.bar}%` }} />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
