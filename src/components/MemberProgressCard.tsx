import type { Member } from '../types'
import { Card } from './Card'

type MemberProgressCardProps = {
  member: Member
}

const statusStyles: Record<Member['status'], string> = {
  active: 'bg-lime/15 text-lime ring-1 ring-lime/35',
  trial: 'bg-white/10 text-white ring-1 ring-white/20',
  paused: 'bg-gym-muted/20 text-gym-muted ring-1 ring-gym-border',
}

export function MemberProgressCard({ member }: MemberProgressCardProps) {
  return (
    <Card className="active:scale-[0.99] transition-transform duration-150">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-2xl tracking-wide text-white">{member.name}</p>
          <p className="text-sm text-gym-muted">{member.plan}</p>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${statusStyles[member.status]}`}
        >
          {member.status}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl border border-gym-border bg-gym-black px-3 py-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-gym-muted">Visits</p>
          <p className="mt-0.5 text-lg font-bold text-white">{member.visits}</p>
        </div>
        <div className="rounded-xl border border-gym-border bg-gym-black px-3 py-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-gym-muted">Member since</p>
          <p className="mt-0.5 text-lg font-bold text-white">{member.joined}</p>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs font-semibold text-gym-muted">
          <span>Goal: {member.goal}</span>
          <span className="text-lime">{member.progressPct}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-gym-border">
          <div
            className="h-full rounded-full bg-gradient-to-r from-lime-dim to-lime shadow-[0_0_12px_rgba(200,255,45,0.45)]"
            style={{ width: `${member.progressPct}%` }}
          />
        </div>
      </div>
    </Card>
  )
}
