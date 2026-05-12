import type { ClassSession } from '../types'
import { dayLabels } from '../data/mock'

type ClassCalendarProps = {
  sessions: ClassSession[]
}

const START_HOUR = 6
const END_HOUR = 21
const SLOT_H = 40

export function ClassCalendar({ sessions }: ClassCalendarProps) {
  const hours = Array.from(
    { length: END_HOUR - START_HOUR },
    (_, i) => START_HOUR + i,
  )

  return (
    <div className="overflow-x-auto pb-2">
      <div className="inline-block min-w-[720px] rounded-2xl border border-gym-border bg-gym-void p-3">
        <div className="grid grid-cols-[56px_repeat(7,minmax(0,1fr))] gap-1 text-[11px] font-bold uppercase tracking-wider text-gym-muted">
          <div />
          {dayLabels.map((d) => (
            <div key={d} className="px-1 py-2 text-center text-white">
              {d}
            </div>
          ))}
        </div>
        <div
          className="relative mt-1 grid grid-cols-[56px_repeat(7,minmax(0,1fr))] gap-1"
          style={{ height: `${(END_HOUR - START_HOUR) * SLOT_H}px` }}
        >
          <div className="relative text-[10px] font-semibold text-gym-muted">
            {hours.map((h) => (
              <div
                key={h}
                className="absolute right-1 text-right"
                style={{ top: `${(h - START_HOUR) * SLOT_H - 6}px` }}
              >
                {h > 12 ? `${h - 12}pm` : `${h}am`}
              </div>
            ))}
          </div>
          {dayLabels.map((_, dayIndex) => (
            <div key={dayIndex} className="relative rounded-xl bg-gym-card/60">
              {hours.map((h) => (
                <div
                  key={h}
                  className="absolute left-0 right-0 border-t border-gym-border/60"
                  style={{ top: `${(h - START_HOUR) * SLOT_H}px` }}
                />
              ))}
              {sessions
                .filter((s) => s.dayIndex === dayIndex)
                .map((s) => {
                  const top = (s.startHour - START_HOUR) * SLOT_H
                  const height = Math.max(s.durationHours * SLOT_H - 4, 28)
                  const full = s.spots.filled >= s.spots.cap
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className={`absolute left-1 right-1 overflow-hidden rounded-xl border px-2 py-1 text-left transition active:scale-[0.98] ${
                        full
                          ? 'border-lime/50 bg-lime/10'
                          : 'border-gym-border bg-gym-void hover:border-lime/30'
                      }`}
                      style={{ top: `${top + 2}px`, height: `${height}px` }}
                    >
                      <p className="truncate text-xs font-bold text-white">{s.name}</p>
                      <p className="truncate text-[10px] text-gym-muted">{s.trainer}</p>
                      <p className="mt-0.5 text-[10px] font-semibold text-lime">
                        {s.spots.filled}/{s.spots.cap} spots
                      </p>
                    </button>
                  )
                })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
