import type { SectionId } from '../types'

const items: { id: SectionId; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'members', label: 'Members' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'classes', label: 'Classes' },
  { id: 'payments', label: 'Payments' },
  { id: 'analytics', label: 'Analytics' },
]

type DesktopSidebarProps = {
  active: SectionId
  onChange: (id: SectionId) => void
}

export function DesktopSidebar({ active, onChange }: DesktopSidebarProps) {
  return (
    <aside className="hidden w-56 shrink-0 flex-col border-r border-gym-border bg-gym-void py-6 md:flex">
      <div className="px-5">
        <p className="font-display text-4xl tracking-wide text-lime">AS</p>
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-gym-muted">Gym OS</p>
      </div>
      <nav className="mt-8 flex flex-1 flex-col gap-1 px-3" aria-label="Sections">
        {items.map((item) => {
          const isActive = item.id === active
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={`rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
                isActive
                  ? 'bg-lime/15 text-lime ring-1 ring-lime/35'
                  : 'text-gym-muted hover:bg-gym-card hover:text-white'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.label}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
