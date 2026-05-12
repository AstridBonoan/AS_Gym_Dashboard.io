import type { ReactNode } from 'react'

type SectionTitleProps = {
  eyebrow?: string
  title: string
  action?: ReactNode
}

export function SectionTitle({ eyebrow, title, action }: SectionTitleProps) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        {eyebrow ? (
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">{eyebrow}</p>
        ) : null}
        <h2 className="font-display text-3xl tracking-wide text-white md:text-4xl">{title}</h2>
      </div>
      {action}
    </div>
  )
}
