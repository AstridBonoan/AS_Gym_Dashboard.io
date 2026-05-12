import type { SectionId } from '../types'

const items: { id: SectionId; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Home', icon: '⌂' },
  { id: 'members', label: 'Members', icon: '◎' },
  { id: 'trainers', label: 'Trainers', icon: '⚡' },
  { id: 'classes', label: 'Classes', icon: '▣' },
  { id: 'payments', label: 'Pay', icon: '$' },
  { id: 'analytics', label: 'Data', icon: '◆' },
]

type BottomNavProps = {
  active: SectionId
  onChange: (id: SectionId) => void
}

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-gym-border bg-gym-black/95 pb-[max(env(safe-area-inset-bottom),10px)] pt-2 backdrop-blur-md md:hidden"
      aria-label="Primary"
    >
      <ul className="mx-auto flex max-w-lg items-stretch justify-between gap-1 px-2">
        {items.map((item) => {
          const isActive = item.id === active
          return (
            <li key={item.id} className="min-w-0 flex-1">
              <button
                type="button"
                onClick={() => onChange(item.id)}
                className={`touch-target flex w-full flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-semibold uppercase tracking-wide transition-colors ${
                  isActive
                    ? 'text-lime'
                    : 'text-gym-muted active:text-white'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg leading-none ${
                    isActive
                      ? 'bg-lime/15 text-lime ring-1 ring-lime/40'
                      : 'bg-gym-card text-gym-muted'
                  }`}
                  aria-hidden
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
