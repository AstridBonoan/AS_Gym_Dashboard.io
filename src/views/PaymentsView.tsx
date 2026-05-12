import { payments } from '../data/mock'
import { Card } from '../components/Card'
import { SectionTitle } from '../components/SectionTitle'

function formatMoney(n: number) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

export function PaymentsView() {
  const paid = payments.filter((p) => p.status === 'paid')
  const total = paid.reduce((s, p) => s + p.amount, 0)

  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Billing" title="Payments" />
      <div className="grid gap-3 md:grid-cols-2">
        <Card>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">Settled (sample)</p>
          <p className="mt-2 font-display text-4xl text-white">{formatMoney(total)}</p>
          <p className="text-sm text-gym-muted">Recent cleared transactions in this feed</p>
        </Card>
        <Card>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">Outstanding</p>
          <p className="mt-2 font-display text-4xl text-lime">
            {formatMoney(payments.filter((p) => p.status === 'pending').reduce((s, p) => s + p.amount, 0))}
          </p>
          <p className="text-sm text-gym-muted">Auto-reminders fire in 24h</p>
        </Card>
      </div>
      <Card padding="sm">
        <ul className="divide-y divide-gym-border">
          {payments.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-3 px-2 py-3">
              <div className="min-w-0">
                <p className="truncate font-semibold text-white">{p.member}</p>
                <p className="text-xs text-gym-muted">
                  {p.date} · {p.method}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-white">{formatMoney(p.amount)}</p>
                <span
                  className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    p.status === 'paid'
                      ? 'bg-lime/15 text-lime ring-1 ring-lime/30'
                      : 'bg-white/10 text-white ring-1 ring-white/15'
                  }`}
                >
                  {p.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
