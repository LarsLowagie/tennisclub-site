// The home page: what a player comes to do. First the next free hours, each one click from the booking
// form, then the lessons by level. The title and intro come from the home page's record in /admin, the
// hours and the price rule from their own records, so a fact changed there is right here at once.
import Link from 'next/link'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { Hero } from '@/components/site/Hero'
import { SITE_NAME } from '@/content/campus-cycle'
import { upcomingHours } from '@/lib/freeHours'
import { LEVELS } from '@/lib/levels'
import config from '@/payload.config'

// Read the database on every visit, never once while the site is built: a booked hour then disappears
// from this list at once.
export const dynamic = 'force-dynamic'

// How many free hours the list shows. More is one click away, on the court pages.
const SHOWN = 5

export default async function HomePage() {
  const payload = await getPayload({ config })
  const home = (await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })).docs[0]
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })
  const free = (await upcomingHours(payload, { limit: 40 })).filter((hour) => hour.placesLeft > 0 && hour.court).slice(0, SHOWN)

  return (
    <div className="grid gap-section">
      <Hero
        title={home?.title ?? SITE_NAME}
        text={home?.intro}
        actions={
          <>
            <ButtonLink href="/courts" size="lg">Book a court</ButtonLink>
            <ButtonLink href="/lessons" size="lg" variant="secondary">Find a lesson</ButtonLink>
          </>
        }
      />

      <section aria-labelledby="free" className="grid gap-5">
        <h2 id="free" className="text-2xl">The next free hours</h2>
        {free.length === 0 ? (
          <p>There is no free hour at the moment. New hours appear here as soon as the club adds them.</p>
        ) : (
          <ul className="border-t-2 border-ink">
            {free.map((hour) => (
              <li key={hour.id} className="grid items-center gap-x-6 gap-y-1 border-b border-line py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
                <span className="font-heading text-xl font-bold">{hour.label}</span>
                <span>{hour.court?.name}</span>
                {/* The link says which hour it books: "Book" alone would read the same five times. */}
                <Link href={`/courts/${hour.court?.slug}?hour=${hour.id}#book`} className="inline-flex min-h-11 items-center font-bold">
                  Book<span className="sr-only"> {hour.label}, {hour.court?.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {facts.pricingRule && <p>{facts.pricingRule} <Link href="/membership">What membership costs</Link></p>}
      </section>

      <section aria-labelledby="lessons" className="grid gap-5">
        <h2 id="lessons" className="text-2xl">Lessons for your level</h2>
        <ul className="grid gap-5 md:grid-cols-3">
          {LEVELS.map((level) => (
            <li key={level.value} className="framed grid content-start gap-2 p-5">
              <h3 className="text-xl"><Link href={`/lessons?level=${level.value}`} className="text-ink">{level.label}</Link></h3>
              <p>{level.meaning}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
