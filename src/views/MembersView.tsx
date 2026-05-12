import { members } from '../data/mock'
import { MemberProgressCard } from '../components/MemberProgressCard'
import { SectionTitle } from '../components/SectionTitle'
import { Card } from '../components/Card'

export function MembersView() {
  const active = members.filter((m) => m.status === 'active').length

  return (
    <div className="space-y-6">
      <SectionTitle
        eyebrow="Directory"
        title="Members"
        action={
          <button
            type="button"
            className="touch-target rounded-xl bg-lime px-4 text-sm font-bold uppercase tracking-wide text-gym-black"
          >
            Add
          </button>
        }
      />
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-gym-muted">Roster health</p>
          <p className="font-display text-3xl text-white">{active} active</p>
        </div>
        <div className="flex gap-6 text-sm">
          <div>
            <p className="text-gym-muted">Trials</p>
            <p className="font-bold text-lime">{members.filter((m) => m.status === 'trial').length}</p>
          </div>
          <div>
            <p className="text-gym-muted">Paused</p>
            <p className="font-bold text-white">{members.filter((m) => m.status === 'paused').length}</p>
          </div>
        </div>
      </Card>
      <div className="grid gap-3 sm:grid-cols-2">
        {members.map((m) => (
          <MemberProgressCard key={m.id} member={m} />
        ))}
      </div>
    </div>
  )
}
