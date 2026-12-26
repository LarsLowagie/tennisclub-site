// One trainer, /trainers/<slug>: the other side of the many-to-many. It lists every lesson this trainer
// gives, read through the join on trainers (src/collections/Trainers.ts).
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { LessonCard } from '@/components/site/LessonCard'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// depth 2: the trainer, their lessons, and the names of the other trainers of those lessons.
const findTrainer = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  return (await payload.find({ collection: 'trainers', where: { slug: { equals: slug } }, depth: 2, limit: 1, joins: { lessons: { limit: 100, sort: 'title' } } })).docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trainer = await findTrainer((await params).slug)
  return trainer ? { title: trainer.name, description: trainer.speciality } : {}
}

export default async function TrainerPage({ params }: Props) {
  const trainer = await findTrainer((await params).slug)
  if (!trainer) notFound()
  const lessons = (trainer.lessons?.docs ?? []).filter((lesson) => typeof lesson === 'object')

  return (
    <article className="pb-6">
      <ParentLink href="/lessons" label="Lessons" current={trainer.name} />
      <PageTitle title={trainer.name} intro={trainer.speciality} className="mt-3 sm:mt-4" />
      <div className="grid gap-block">
        <section aria-labelledby="about" className="grid gap-3">
          <h2 id="about" className="text-2xl">About {trainer.name}</h2>
          <p className="max-w-(--container-reading)">{trainer.about}</p>
        </section>
        <section aria-labelledby="lessons" className="grid gap-5">
          <h2 id="lessons" className="text-2xl">{lessons.length === 0 ? 'No lessons at the moment' : `Lessons with ${trainer.name}`}</h2>
          <ul className="grid gap-5 md:grid-cols-2">
            {lessons.map((lesson) => (
              <li key={lesson.id} className="grid">
                <LessonCard lesson={lesson} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  )
}
