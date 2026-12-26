// The lessons, /lessons, with a filter in the address: /lessons?level=beginner lists only the lessons
// for beginners. The filter is a plain form that sends with GET, so it works without JavaScript, the
// Back button returns to it, and a filtered list can be shared.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { LessonCard } from '@/components/site/LessonCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { TrackStep } from '@/components/site/TrackStep'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { findLevel, LEVELS } from '@/lib/levels'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Lessons',
  description: 'Weekly tennis lessons at Meadow Lane Tennis Club, for beginners, improvers and competitive players.',
}

type Props = { searchParams?: Promise<{ level?: string | string[] }> }

export default async function LessonsPage({ searchParams }: Props = {}) {
  // An address with a level that does not exist shows every lesson.
  const chosen = findLevel((await searchParams)?.level)
  const payload = await getPayload({ config })
  const lessons = (
    await payload.find({
      collection: 'lessons',
      where: chosen ? { level: { equals: chosen.value } } : {},
      sort: 'title',
      depth: 1,
      limit: 100,
    })
  ).docs

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title="Find a lesson" intro="Every lesson is weekly and in a small group. Choose your level to see the ones that fit you." className="mb-0" />

      <section aria-labelledby="levels" className="grid gap-4">
        <h2 id="levels" className="text-2xl">Which level are you?</h2>
        <dl className="grid gap-4 sm:grid-cols-3">
          {LEVELS.map((level) => (
            <div key={level.value} className="border-t-4 border-ink pt-3">
              <dt className="font-bold">{level.label}</dt>
              <dd>{level.meaning}</dd>
            </div>
          ))}
        </dl>
        <form method="get" className="flex flex-wrap items-end gap-3">
          <div className="grid w-full gap-2 sm:w-64">
            <Label htmlFor="level">Level</Label>
            <NativeSelect id="level" name="level" defaultValue={chosen?.value ?? ''}>
              <NativeSelectOption value="">Every level</NativeSelectOption>
              {LEVELS.map((level) => (
                <NativeSelectOption key={level.value} value={level.value}>{level.label}</NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
          <Button type="submit">Show lessons</Button>
        </form>
      </section>

      {chosen && <TrackStep event="filter_used" props={{ level: chosen.value }} once={chosen.value} />}

      <section aria-labelledby="results" className="grid gap-5">
        <h2 id="results" className="text-2xl">{chosen ? `${chosen.label} lessons` : 'All lessons'}</h2>
        {/* role="status": a screen reader reads out how many lessons the filter left. */}
        <p role="status">{lessons.length === 1 ? '1 lesson' : `${lessons.length} lessons`}</p>
        {lessons.length === 0 ? (
          <Notice tone="warning" label="No lesson" className="max-w-3xl">
            <p>There is no lesson here at the moment.</p>
            {chosen && <ButtonLink href="/lessons" variant="secondary" className="mt-2 w-fit">Show every level</ButtonLink>}
          </Notice>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2">
            {lessons.map((lesson) => (
              <li key={lesson.id} className="grid">
                <LessonCard lesson={lesson} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
