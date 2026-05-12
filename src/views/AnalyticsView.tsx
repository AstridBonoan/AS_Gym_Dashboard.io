import { membershipStats, revenueSummary } from '../data/mock'
import { Card } from '../components/Card'
import { RevenueBars } from '../components/RevenueBars'
import { SectionTitle } from '../components/SectionTitle'

export function AnalyticsView() {
  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Insights" title="Analytics" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">Acquisition</p>
          <p className="mt-2 font-display text-4xl text-white">+{membershipStats.newThisMonth}</p>
          <p className="text-sm text-gym-muted">Net new members this month</p>
        </Card>
        <Card>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">Engagement</p>
          <p className="mt-2 font-display text-4xl text-white">{membershipStats.avgVisitsPerWeek}x</p>
          <p className="text-sm text-gym-muted">Avg weekly visits per active member</p>
        </Card>
        <Card>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">Retention</p>
          <p className="mt-2 font-display text-4xl text-white">{membershipStats.retentionPct}%</p>
          <p className="text-sm text-gym-muted">90-day retention benchmark</p>
        </Card>
      </div>
      <Card>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">Revenue trend</p>
            <p className="mt-1 font-display text-3xl text-white">Momentum</p>
            <p className="text-sm text-gym-muted">Indexed monthly performance</p>
          </div>
        </div>
        <div className="mt-6">
          <RevenueBars data={revenueSummary.series} />
        </div>
      </Card>
    </div>
  )
}
