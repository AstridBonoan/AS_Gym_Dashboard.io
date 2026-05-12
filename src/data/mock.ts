import type {
  ClassSession,
  Member,
  NotificationItem,
  PaymentRow,
  Trainer,
} from '../types'

export const membershipStats = {
  activeMembers: 428,
  newThisMonth: 37,
  churnRisk: 12,
  avgVisitsPerWeek: 3.2,
  retentionPct: 94,
}

export const revenueSummary = {
  mtd: 48200,
  lastMonth: 45100,
  recurringPct: 78,
  series: [
    { label: 'Jan', value: 38 },
    { label: 'Feb', value: 42 },
    { label: 'Mar', value: 40 },
    { label: 'Apr', value: 45 },
    { label: 'May', value: 48 },
  ],
}

export const notifications: NotificationItem[] = [
  {
    id: '1',
    title: 'Payment received',
    body: 'Jordan Lee — Elite Annual renewed.',
    time: '2m ago',
    unread: true,
  },
  {
    id: '2',
    title: 'Class full',
    body: 'HIIT Burn — 6:00 PM waitlist at 4.',
    time: '18m ago',
    unread: true,
  },
  {
    id: '3',
    title: 'Trainer swap',
    body: 'Maya covers Spin for Alex tomorrow.',
    time: '1h ago',
    unread: false,
  },
  {
    id: '4',
    title: 'Equipment check',
    body: 'Rack 3 flagged during walkthrough.',
    time: '3h ago',
    unread: false,
  },
]

export const members: Member[] = [
  {
    id: 'm1',
    name: 'Jordan Lee',
    plan: 'Elite Annual',
    status: 'active',
    joined: 'Jan 2024',
    visits: 18,
    goal: 'Strength + mobility',
    progressPct: 72,
  },
  {
    id: 'm2',
    name: 'Sam Rivera',
    plan: 'Pro Monthly',
    status: 'active',
    joined: 'Mar 2025',
    visits: 11,
    goal: 'Fat loss sprint',
    progressPct: 58,
  },
  {
    id: 'm3',
    name: 'Casey Morgan',
    plan: 'Trial',
    status: 'trial',
    joined: 'May 2025',
    visits: 4,
    goal: 'Consistency baseline',
    progressPct: 35,
  },
  {
    id: 'm4',
    name: 'Riley Chen',
    plan: 'Pro Monthly',
    status: 'paused',
    joined: 'Nov 2024',
    visits: 6,
    goal: 'Return-to-gym',
    progressPct: 22,
  },
]

export const trainers: Trainer[] = [
  {
    id: 't1',
    name: 'Alex Vega',
    specialty: 'Powerlifting',
    sessionsToday: 6,
    nextSlot: '4:30 PM — Floor',
    avatarHue: 82,
  },
  {
    id: 't2',
    name: 'Maya Brooks',
    specialty: 'Spin & cardio',
    sessionsToday: 5,
    nextSlot: '5:00 PM — Studio B',
    avatarHue: 118,
  },
  {
    id: 't3',
    name: 'Chris Okonkwo',
    specialty: 'Athletic performance',
    sessionsToday: 4,
    nextSlot: '6:15 PM — Turf',
    avatarHue: 45,
  },
]

export const weekClasses: ClassSession[] = [
  {
    id: 'c1',
    name: 'HIIT Burn',
    trainer: 'Maya',
    dayIndex: 0,
    startHour: 6,
    durationHours: 1,
    spots: { filled: 18, cap: 20 },
  },
  {
    id: 'c2',
    name: 'Power Hour',
    trainer: 'Alex',
    dayIndex: 0,
    startHour: 17,
    durationHours: 1,
    spots: { filled: 12, cap: 14 },
  },
  {
    id: 'c3',
    name: 'Spin Rush',
    trainer: 'Maya',
    dayIndex: 1,
    startHour: 18,
    durationHours: 0.75,
    spots: { filled: 20, cap: 20 },
  },
  {
    id: 'c4',
    name: 'Yoga Flow',
    trainer: 'Chris',
    dayIndex: 2,
    startHour: 7,
    durationHours: 1,
    spots: { filled: 9, cap: 16 },
  },
  {
    id: 'c5',
    name: 'Athletic Lab',
    trainer: 'Chris',
    dayIndex: 3,
    startHour: 16,
    durationHours: 1.5,
    spots: { filled: 10, cap: 12 },
  },
  {
    id: 'c6',
    name: 'Weekend Warrior',
    trainer: 'Alex',
    dayIndex: 5,
    startHour: 9,
    durationHours: 1.25,
    spots: { filled: 15, cap: 18 },
  },
]

export const payments: PaymentRow[] = [
  {
    id: 'p1',
    member: 'Jordan Lee',
    amount: 1299,
    method: 'Card',
    date: 'May 9',
    status: 'paid',
  },
  {
    id: 'p2',
    member: 'Sam Rivera',
    amount: 89,
    method: 'ACH',
    date: 'May 8',
    status: 'paid',
  },
  {
    id: 'p3',
    member: 'Casey Morgan',
    amount: 49,
    method: 'Card',
    date: 'May 8',
    status: 'pending',
  },
  {
    id: 'p4',
    member: 'Riley Chen',
    amount: 89,
    method: 'Card',
    date: 'May 5',
    status: 'paid',
  },
]

export const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
