// What this is: the title at the top of an ordinary page, standing on a court's baseline: a dark line
// with the short centre mark every court has. Every page has exactly one <h1>: this one (the home page
// uses Hero instead).
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type PageTitleProps = {
  title: string
  intro?: string | null
  // Optional small things under the intro.
  children?: ReactNode
  // For example a smaller top margin when a "Courts ›" line (ParentLink) sits above the title.
  className?: string
}

export function PageTitle({ title, intro, children, className }: PageTitleProps) {
  return (
    <header className={cn('baseline mt-8 mb-block grid gap-4 pb-8 sm:mt-12', className)}>
      <h1 className="max-w-[22ch] text-3xl">{title}</h1>
      {intro && <p className="max-w-(--container-reading) text-lg">{intro}</p>}
      {children}
    </header>
  )
}
