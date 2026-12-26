// The list of courts, where the menu's "Courts" link goes. It lists every clinic
// with a link to its own page. Until an editor adds a clinic in /admin, it says so honestly and
// explains what the clinic will be, instead of showing an empty page.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { formatWhen } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Courts',
  description: 'The three courts of Meadow Lane Tennis Club. Choose a court and book an hour for your game.',
}

export default async function ClinicsPage() {
  const payload = await getPayload({ config })
  // In the order players name them: Court 1, Court 2, Court 3.
  const clinics = (await payload.find({ collection: 'clinics', sort: 'name', depth: 0, limit: 20 })).docs

  return (
    <div className="pb-6">
      <PageTitle
        title="Courts"
        intro="Three courts, each with its own free hours. Choose a court, then book an hour on its page."
      />
      {clinics.length === 0 ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">The courts open soon</p>
          <p>When they open, you can book an hour on this page for your game.</p>
        </Notice>
      ) : (
        <ul className="grid gap-5 lg:grid-cols-3">
          {clinics.map((clinic) => (
            <li key={clinic.id} className="grid">
              <FramedCard title={clinic.name} href={`/courts/${clinic.slug}`} headingLevel="h2">
                <p className="font-semibold">{formatWhen(clinic)}{clinic.surface && <><br />{clinic.surface}</>}</p>
                <p>{clinic.summary}</p>
                <ButtonLink href={`/courts/${clinic.slug}`} className="w-fit">Book an hour</ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
