type Point = { label: string; value: number }

type RevenueBarsProps = {
  data: Point[]
  format?: (n: number) => string
}

export function RevenueBars({ data, format = (n) => `$${n}k` }: RevenueBarsProps) {
  const max = Math.max(...data.map((d) => d.value), 1)

  return (
    <div className="flex h-44 items-end justify-between gap-2">
      {data.map((d) => {
        const h = Math.round((d.value / max) * 100)
        return (
          <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex w-full flex-1 items-end justify-center">
              <div
                className="w-full max-w-[44px] rounded-t-xl bg-gradient-to-t from-lime-dim to-lime shadow-[0_0_20px_rgba(200,255,45,0.25)] transition-all duration-300"
                style={{ height: `${Math.max(h, 12)}%` }}
                title={format(d.value)}
              />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-gym-muted">
              {d.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
