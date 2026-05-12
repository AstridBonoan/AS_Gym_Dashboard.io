type StatTileProps = {
  label: string
  value: string
  hint?: string
  trend?: 'up' | 'down' | 'neutral'
}

export function StatTile({ label, value, hint, trend = 'neutral' }: StatTileProps) {
  const trendColor =
    trend === 'up'
      ? 'text-lime'
      : trend === 'down'
        ? 'text-gym-muted'
        : 'text-gym-muted'

  return (
    <div className="rounded-2xl border border-gym-border bg-gym-void p-4 active:scale-[0.98] transition-transform duration-150">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-gym-muted">
        {label}
      </p>
      <p className="mt-1 font-display text-3xl leading-none tracking-wide text-white">
        {value}
      </p>
      {hint ? <p className={`mt-1 text-xs font-medium ${trendColor}`}>{hint}</p> : null}
    </div>
  )
}
