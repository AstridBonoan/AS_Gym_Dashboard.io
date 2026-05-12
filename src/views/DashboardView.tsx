import { membershipStats, members, revenueSummary } from '../data/mock'
import { Card } from '../components/Card'
import { MemberProgressCard } from '../components/MemberProgressCard'
import { RevenueBars } from '../components/RevenueBars'
import { SectionTitle } from '../components/SectionTitle'
import { StatTile } from '../components/StatTile'

export function DashboardView() {
  const delta = Math.round(
    ((revenueSummary.mtd - revenueSummary.lastMonth) / revenueSummary.lastMonth) * 100,
  )

  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Today" title="Command center" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile
          label="Active members"
          value={membershipStats.activeMembers.toLocaleString()}
          hint="+12% vs last quarter"
          trend="up"
        />
        <StatTile
          label="New this month"
          value={`+${membershipStats.newThisMonth}`}
          hint="Trials converting strong"
          trend="up"
        />
        <StatTile
          label="Churn risk"
          value={membershipStats.churnRisk.toString()}
          hint="Needs outreach"
          trend="neutral"
        />
        <StatTile
          label="Avg visits / wk"
          value={membershipStats.avgVisitsPerWeek.toFixed(1)}
          hint="Floor traffic steady"
          trend="neutral"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">Revenue</p>
              <p className="mt-1 font-display text-4xl tracking-wide text-white">
                ${(revenueSummary.mtd / 1000).toFixed(1)}k
              </p>
              <p className="mt-1 text-sm text-gym-muted">Month to date</p>
            </div>
            <span className="rounded-full bg-lime/15 px-3 py-1 text-xs font-bold text-lime ring-1 ring-lime/35">
              +{delta}% MoM
            </span>
          </div>
          <div className="mt-6">
            <RevenueBars data={revenueSummary.series} />
          </div>
        </Card>

        <Card>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">Retention pulse</p>
          <p className="mt-2 font-display text-5xl text-white">{membershipStats.retentionPct}%</p>
          <p className="mt-2 text-sm text-gym-muted">
            Rolling 90-day retention across all plans. Push win-backs for paused accounts.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-gym-border bg-gym-black p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gym-muted">MRR mix</p>
              <p className="mt-1 text-2xl font-bold text-white">{revenueSummary.recurringPct}%</p>
              <p className="text-xs text-gym-muted">Recurring vs drop-in</p>
            </div>
            <div className="rounded-xl border border-gym-border bg-gym-black p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gym-muted">Front desk</p>
              <p className="mt-1 text-2xl font-bold text-lime">Live</p>
              <p className="text-xs text-gym-muted">3 check-ins / 5 min</p>
            </div>
          </div>
        </Card>
      </div>

      <div>
        <SectionTitle eyebrow="Spotlight" title="Member momentum" />
        <div className="grid gap-3 sm:grid-cols-2">
          {members.slice(0, 2).map((m) => (
            <MemberProgressCard key={m.id} member={m} />
          ))}
        </div>
      </div>
    </div>
  )
}
