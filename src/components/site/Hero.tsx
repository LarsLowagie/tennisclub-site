// What this is: the opening of the home page: a court in the club's green with white lines, the club's
// name, one sentence and the two things a user comes to do.
//
// What to change: the TAGLINE below. The title and text come from the home page's record in /admin, the
// actions from src/app/(site)/page.tsx.
import type { ReactNode } from 'react'
import { CourtDrawing } from './CourtDrawing'

const TAGLINE = 'Courts and lessons on Meadow Lane'

export function Hero({ title, text, actions }: { title: string; text?: string | null; actions?: ReactNode }) {
  return (
    <section className="on-court -mx-gutter grid items-center gap-block bg-purple px-gutter py-12 text-canvas lg:grid-cols-[1.1fr_1fr] lg:py-16">
      <div className="grid gap-5">
        <p className="font-semibold text-mint">{TAGLINE}</p>
        <h1 className="max-w-[12ch] text-4xl">{title}</h1>
        {text && <p className="max-w-[46ch] text-lg">{text}</p>}
        {actions && <div className="mt-2 flex flex-wrap gap-3">{actions}</div>}
      </div>
      <CourtDrawing className="w-full max-lg:max-w-md" />
    </section>
  )
}
