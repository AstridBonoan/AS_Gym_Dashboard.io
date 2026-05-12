import type { NotificationItem } from '../types'

type NotificationDrawerProps = {
  open: boolean
  onClose: () => void
  items: NotificationItem[]
  onMarkAllRead: () => void
}

export function NotificationDrawer({
  open,
  onClose,
  items,
  onMarkAllRead,
}: NotificationDrawerProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end md:justify-center">
      <button
        type="button"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        aria-label="Close notifications"
        onClick={onClose}
      />
      <aside
        className="relative flex h-full w-full max-w-md translate-x-0 flex-col border-l border-gym-border bg-gym-void shadow-2xl transition-transform duration-200 md:my-auto md:h-[min(90dvh,640px)] md:rounded-2xl md:border"
        role="dialog"
        aria-modal="true"
        aria-labelledby="notif-title"
      >
        <header className="flex items-center justify-between border-b border-gym-border px-4 py-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">Inbox</p>
            <h2 id="notif-title" className="font-display text-3xl tracking-wide text-white">
              Alerts
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="touch-target rounded-xl border border-gym-border px-3 text-xs font-semibold uppercase tracking-wide text-gym-muted transition hover:border-lime/40 hover:text-lime"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={onClose}
              className="touch-target rounded-xl border border-gym-border px-3 text-sm font-bold text-white"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </header>
        <ul className="scrollbar-thin flex-1 overflow-y-auto px-3 py-3">
          {items.map((n) => (
            <li key={n.id}>
              <article
                className={`mb-2 rounded-2xl border px-4 py-3 ${
                  n.unread
                    ? 'border-lime/35 bg-lime/5'
                    : 'border-gym-border bg-gym-card'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-white">{n.title}</h3>
                  {n.unread ? (
                    <span className="h-2 w-2 shrink-0 rounded-full bg-lime" aria-label="Unread" />
                  ) : null}
                </div>
                <p className="mt-1 text-sm text-gym-muted">{n.body}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-gym-muted">
                  {n.time}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  )
}
