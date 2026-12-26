// One clinic's page, /courts/<slug>: example task 2, "book a clinic slot". It shows the clinic and
// the booking form with the time slots that have not started yet and their places left.
// The checks and the save are in src/tasks/book-slot/ (see its README.md).
//
// Bookings are private: this page reads only HOW MANY bookings each slot has, never a name or an
// e-mail address.
import { randomUUID } from 'node:crypto'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { BookingForm } from '@/components/site/BookingForm'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { formatWhen } from '@/lib/format'
import { upcomingHours } from '@/lib/freeHours'
import { membersAreaOn, signedInMember } from '@/lib/membersArea'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ hour?: string | string[] }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findClinic = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({ collection: 'clinics', where: { slug: { equals: slug } }, depth: 0, limit: 1, joins: false })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const clinic = await findClinic((await params).slug)
  if (!clinic) return {}
  return { title: clinic.name, description: clinic.summary }
}

export default async function ClinicPage({ params, searchParams }: Props) {
  const clinic = await findClinic((await params).slug)
  // No clinic with this slug: the "not found" page, which explains and offers a way on.
  if (!clinic) notFound()
  const payload = await getPayload({ config })

  // The next 12 hours of this court, so the list stays short on a phone; later ones follow as these pass.
  const slots = await upcomingHours(payload, { court: clinic.id, limit: 12 })
  // The hour chosen on the home page (?hour=...), when it is one of these and still free.
  const { hour } = await searchParams
  const chosenHour = slots.find((slot) => String(slot.id) === hour && slot.placesLeft > 0)
  const allFull = slots.length > 0 && slots.every((slot) => slot.placesLeft === 0)

  // The place, from the Site facts global (src/globals/SiteFacts.ts).
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })

  // The optional members' area (src/lib/membersArea.ts): who is logged in, so the form can say that
  // this booking will be saved to their account and fill in their name and e-mail address. While the
  // area is off this asks for nothing at all - not the request's headers, and not the members
  // collection - and the form below is exactly the one everyone else sees.
  const member = membersAreaOn() ? await signedInMember(payload, await headers()) : null

  return (
    <article className="pb-6">
      <ParentLink href="/courts" label="Courts" current={clinic.name} />
      <PageTitle
        title={clinic.name}
        intro="Choose an hour and book it here for two to four players."
        className="mt-3 sm:mt-4"
      />

      <div className="grid gap-block lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        {/* First in the page (a phone shows it first), on the right on wide screens. */}
        <section aria-labelledby="facts" className="framed grid gap-4 p-6 lg:col-start-2 lg:row-start-1">
          <h2 id="facts" className="text-xl">At a glance</h2>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
            <dt className="text-ink-soft">Free hours</dt>
            <dd className="font-semibold">{formatWhen(clinic)}</dd>
            {clinic.surface && (
              <>
                <dt className="text-ink-soft">Surface</dt>
                <dd className="min-w-0 font-semibold">{clinic.surface}</dd>
              </>
            )}
            {facts.place && (
              <>
                <dt className="text-ink-soft">Place</dt>
                <dd className="min-w-0 font-semibold [overflow-wrap:anywhere]">{facts.place}</dd>
              </>
            )}
          </dl>
        </section>

        <div className="grid content-start gap-block lg:col-start-1 lg:row-start-1">
          <section aria-labelledby="about" className="grid gap-3">
            <h2 id="about" className="text-2xl">About this court</h2>
            <p className="max-w-(--container-reading)">{clinic.summary}</p>
          </section>

          <section aria-labelledby="book" className="framed grid gap-5 p-5 sm:p-8">
            <h2 id="book" className="text-2xl">Book an hour</h2>
            {slots.length === 0 ? (
              <Notice tone="warning" label="No times yet">
                <p>There are no free hours yet. Check back soon.</p>
              </Notice>
            ) : allFull ? (
              <Notice tone="warning" label="Fully booked">
                <p className="font-semibold">Every hour is taken.</p>
                <p>Check this page again later: a place frees up when someone cancels.</p>
              </Notice>
            ) : (
              // The time slots are shown inside the form, by SlotPicker (src/components/site/SlotPicker.tsx).
              // requestId: a new random code for each form, so the same form sent twice saves one booking.
              <BookingForm
                clinic={clinic.slug}
                slots={slots}
                requestId={randomUUID()}
                chosenHour={chosenHour && String(chosenHour.id)}
                member={member && { name: member.name ?? '', email: member.email }}
              />
            )}
          </section>
        </div>
      </div>
    </article>
  )
}
