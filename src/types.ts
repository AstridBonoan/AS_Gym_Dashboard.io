export type SectionId =
  | 'dashboard'
  | 'members'
  | 'trainers'
  | 'classes'
  | 'payments'
  | 'analytics'

export type NotificationItem = {
  id: string
  title: string
  body: string
  time: string
  unread: boolean
}

export type Member = {
  id: string
  name: string
  plan: string
  status: 'active' | 'trial' | 'paused'
  joined: string
  visits: number
  goal: string
  progressPct: number
}

export type Trainer = {
  id: string
  name: string
  specialty: string
  sessionsToday: number
  nextSlot: string
  avatarHue: number
}

export type ClassSession = {
  id: string
  name: string
  trainer: string
  dayIndex: number
  startHour: number
  durationHours: number
  spots: { filled: number; cap: number }
}

export type PaymentRow = {
  id: string
  member: string
  amount: number
  method: string
  date: string
  status: 'paid' | 'pending'
}
