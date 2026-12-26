// One lesson, /lessons/<slug>: everything a player needs to decide. Its trainers are one side of the
// many-to-many; each name leads to the trainer's page, which lists their lessons from the other side.
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { ButtonLink } from '@/components/site/ButtonLink'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { formatPrice, formatWhen } from '@/lib/format'
import { findLevel } from '@/lib/levels'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findLesson = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  return (await payload.find({ collection: 'lessons', where: { slug: { equals: slug } }, depth: 1, limit: 1 })).docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = await findLesson((await params).slug)
  return lesson ? { title: lesson.title, description: lesson.summary } : {}
}

export default async function LessonPage({ params }: Props) {
  const lesson = await findLesson((await params).slug)
  if (!lesson) notFound()
  const level = findLevel(lesson.level)
  const trainers = lesson.trainers.filter((trainer) => typeof trainer === 'object')
  const court = lesson.court && typeof lesson.court === 'object' ? lesson.court : null

  return (
    <article className="pb-6">
      <ParentLink href="/lessons" label="Lessons" current={lesson.title} />
      <PageTitle title={lesson.title} intro={lesson.summary} className="mt-3 sm:mt-4" />

      <div className="grid gap-block lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <section aria-labelledby="facts" className="framed grid gap-4 p-6 lg:col-start-2 lg:row-start-1">
          <h2 id="facts" className="text-xl">At a glance</h2>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
            <dt className="text-ink-soft">Level</dt>
            <dd className="font-semibold">{level?.label}</dd>
            <dt className="text-ink-soft">When</dt>
            <dd className="font-semibold">{formatWhen(lesson)}</dd>
            <dt className="text-ink-soft">Price</dt>
            <dd className="font-semibold">{formatPrice(lesson.price)} per lesson</dd>
            <dt className="text-ink-soft">Group</dt>
            <dd className="font-semibold">At most {lesson.groupSize} players</dd>
            {court && (
              <>
                <dt className="text-ink-soft">Where</dt>
                <dd className="font-semibold"><Link href={`/courts/${court.slug}`}>{court.name}</Link></dd>
              </>
            )}
          </dl>
        </section>

        <div className="grid content-start gap-block lg:col-start-1 lg:row-start-1">
          {level && (
            <section aria-labelledby="fits" className="grid gap-3">
              <h2 id="fits" className="text-2xl">Does it fit you?</h2>
              <p className="max-w-(--container-reading)">{level.meaning}</p>
            </section>
          )}
          {lesson.bring && (
            <section aria-labelledby="bring" className="grid gap-3">
              <h2 id="bring" className="text-2xl">What to bring</h2>
              <p className="max-w-(--container-reading)">{lesson.bring}</p>
            </section>
          )}
          <section aria-labelledby="trainers" className="grid gap-3">
            <h2 id="trainers" className="text-2xl">Your {trainers.length === 1 ? 'trainer' : 'trainers'}</h2>
            <ul className="grid gap-2">
              {trainers.map((trainer) => (
                <li key={trainer.id}>
                  <Link href={`/trainers/${trainer.slug}`} className="font-semibold">{trainer.name}</Link>: {trainer.speciality}
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="join" className="grid gap-3">
            <h2 id="join" className="text-2xl">How to join</h2>
            {/* Honest about what the site cannot do: lessons are not booked online. */}
            <p className="max-w-(--container-reading)">You cannot sign up for a lesson on this site. Ask for a place at the clubhouse or by e-mail, and pay there.</p>
            <ButtonLink href="/contact" variant="secondary" className="w-fit">See how to reach us</ButtonLink>
          </section>
        </div>
      </div>
    </article>
  )
}
