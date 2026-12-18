import type { ReactNode } from 'react'

// The big gradient heading used at the top of every section
export default function SectionTitle({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <h2 className="hero-heading text-[10vw] font-bold uppercase leading-none sm:text-5xl md:text-7xl lg:text-8xl">{children}</h2>
      {aside && <div className="max-w-sm text-lg font-light text-ink/70">{aside}</div>}
    </div>
  )
}
