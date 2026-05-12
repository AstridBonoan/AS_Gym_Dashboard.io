import { trainers } from '../data/mock'
import { Card } from '../components/Card'
import { SectionTitle } from '../components/SectionTitle'

export function TrainersView() {
  return (
    <div className="space-y-6">
      <SectionTitle
        eyebrow="Floor"
        title="Trainers"
        action={
          <button
            type="button"
            className="touch-target rounded-xl border border-gym-border px-4 text-sm font-bold uppercase tracking-wide text-white"
          >
            Schedule
          </button>
        }
      />
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {trainers.map((t) => (
          <Card key={t.id} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-black text-gym-black"
                style={{
                  background: `linear-gradient(135deg, hsl(${t.avatarHue} 100% 70%), hsl(${t.avatarHue} 90% 45%))`,
                }}
                aria-hidden
              >
                {t.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')}
              </div>
              <div className="min-w-0">
                <p className="truncate font-display text-2xl tracking-wide text-white">{t.name}</p>
                <p className="text-sm text-gym-muted">{t.specialty}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border border-gym-border bg-gym-black px-3 py-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gym-muted">Sessions today</p>
                <p className="mt-0.5 text-xl font-bold text-lime">{t.sessionsToday}</p>
              </div>
              <div className="rounded-xl border border-gym-border bg-gym-black px-3 py-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gym-muted">Load</p>
                <p className="mt-0.5 text-xl font-bold text-white">High</p>
              </div>
            </div>
            <div className="rounded-xl border border-lime/25 bg-lime/5 px-3 py-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-lime">Next on floor</p>
              <p className="mt-1 text-sm font-semibold text-white">{t.nextSlot}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
