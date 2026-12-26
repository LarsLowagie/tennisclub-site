// What this is: one lesson in a list: its level, name, time, price and trainers. The lessons page, the
// home page and a trainer's page all use it, so a lesson looks the same everywhere.
import { Badge } from '@/components/ui/badge'
import { formatPrice, formatWhen } from '@/lib/format'
import { findLevel } from '@/lib/levels'
import type { Lesson } from '@/payload-types'
import { FramedCard } from './FramedCard'

export function LessonCard({ lesson, headingLevel = 'h3' }: { lesson: Lesson; headingLevel?: 'h2' | 'h3' }) {
  // The trainers come as records when the page read them with depth 1, and as numbers otherwise.
  const trainers = (lesson.trainers ?? []).flatMap((trainer) => (typeof trainer === 'object' ? [trainer.name] : []))
  return (
    <FramedCard title={lesson.title} href={`/lessons/${lesson.slug}`} headingLevel={headingLevel}>
      <Badge>{findLevel(lesson.level)?.label}</Badge>
      <p className="font-semibold">{formatWhen(lesson)} · {formatPrice(lesson.price)}</p>
      <p>{lesson.summary}</p>
      {trainers.length > 0 && <p className="text-ink-soft">With {trainers.join(' and ')}</p>}
    </FramedCard>
  )
}
