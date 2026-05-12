import { weekClasses } from '../data/mock'
import { ClassCalendar } from '../components/ClassCalendar'
import { SectionTitle } from '../components/SectionTitle'
import { Card } from '../components/Card'

export function ClassesView() {
  return (
    <div className="space-y-6">
      <SectionTitle
        eyebrow="Studio"
        title="Classes"
        action={
          <button
            type="button"
            className="touch-target rounded-xl bg-lime px-4 text-sm font-bold uppercase tracking-wide text-gym-black"
          >
            New class
          </button>
        }
      />
      <div className="grid gap-3 md:grid-cols-3">
        <Card>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">This week</p>
          <p className="mt-1 font-display text-4xl text-white">{weekClasses.length}</p>
          <p className="text-sm text-gym-muted">Sessions on the live calendar</p>
        </Card>
        <Card>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">Capacity</p>
          <p className="mt-1 font-display text-4xl text-white">91%</p>
          <p className="text-sm text-gym-muted">Avg fill across primetime blocks</p>
        </Card>
        <Card>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">Waitlists</p>
          <p className="mt-1 font-display text-4xl text-white">4</p>
          <p className="text-sm text-gym-muted">Classes with overflow demand</p>
        </Card>
      </div>
      <ClassCalendar sessions={weekClasses} />
    </div>
  )
}
