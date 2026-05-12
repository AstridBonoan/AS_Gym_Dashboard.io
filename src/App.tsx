import { useMemo, useState } from 'react'
import type { NotificationItem, SectionId } from './types'
import { notifications as seedNotifications } from './data/mock'
import { BottomNav } from './components/BottomNav'
import { DesktopSidebar } from './components/DesktopSidebar'
import { NotificationDrawer } from './components/NotificationDrawer'
import { DashboardView } from './views/DashboardView'
import { MembersView } from './views/MembersView'
import { TrainersView } from './views/TrainersView'
import { ClassesView } from './views/ClassesView'
import { PaymentsView } from './views/PaymentsView'
import { AnalyticsView } from './views/AnalyticsView'

function App() {
  const [section, setSection] = useState<SectionId>('dashboard')
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifs, setNotifs] = useState<NotificationItem[]>(() => [...seedNotifications])

  const unreadCount = useMemo(() => notifs.filter((n) => n.unread).length, [notifs])

  const markAllRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, unread: false })))
  }

  const content = (() => {
    switch (section) {
      case 'dashboard':
        return <DashboardView />
      case 'members':
        return <MembersView />
      case 'trainers':
        return <TrainersView />
      case 'classes':
        return <ClassesView />
      case 'payments':
        return <PaymentsView />
      case 'analytics':
        return <AnalyticsView />
      default:
        return <DashboardView />
    }
  })()

  return (
    <div className="flex min-h-dvh bg-gym-black text-white">
      <DesktopSidebar active={section} onChange={setSection} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-gym-border bg-gym-black/90 px-4 py-3 backdrop-blur-md md:px-8">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3 md:hidden">
              <div className="leading-none">
                <p className="font-display text-3xl tracking-wide text-lime">AS</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gym-muted">Gym OS</p>
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold uppercase tracking-wider text-gym-muted">
                  {section}
                </p>
                <h1 className="truncate font-display text-2xl tracking-wide text-white">
                  {section === 'dashboard' ? 'Dashboard' : null}
                  {section === 'members' ? 'Members' : null}
                  {section === 'trainers' ? 'Trainers' : null}
                  {section === 'classes' ? 'Classes' : null}
                  {section === 'payments' ? 'Payments' : null}
                  {section === 'analytics' ? 'Analytics' : null}
                </h1>
              </div>
            </div>
            <div className="hidden md:block">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">Operations</p>
              <h1 className="font-display text-4xl tracking-wide text-white">
                {section === 'dashboard' && 'Dashboard'}
                {section === 'members' && 'Members'}
                {section === 'trainers' && 'Trainers'}
                {section === 'classes' && 'Classes'}
                {section === 'payments' && 'Payments'}
                {section === 'analytics' && 'Analytics'}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              className="touch-target relative flex items-center justify-center rounded-2xl border border-gym-border bg-gym-card px-4 text-sm font-bold uppercase tracking-wide text-white transition active:scale-95"
              aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ''}`}
            >
              Alerts
              {unreadCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-lime px-1 text-[10px] font-black text-gym-black">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              ) : null}
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 pb-28 md:px-8 md:py-8 md:pb-10">
          {content}
        </main>
      </div>

      <BottomNav active={section} onChange={setSection} />

      <NotificationDrawer
        open={notifOpen}
        onClose={() => setNotifOpen(false)}
        items={notifs}
        onMarkAllRead={markAllRead}
      />
    </div>
  )
}

export default App
