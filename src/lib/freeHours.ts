// The hours of a court that have not started yet, with how many places each one has left. The home page
// and the court pages both use it, so they can never disagree about what is free.
//
// Bookings are private. This server code reads them with overrideAccess: true, and `select` fetches only
// which hour each booking is for: never a name or an e-mail address.
import type { Payload, Where } from 'payload'
import { formatSlotTime } from './format'

export type Hour = { id: number; label: string; placesLeft: number; court: { name: string; slug: string } | null }

export async function upcomingHours(payload: Payload, { court, limit }: { court?: number; limit: number }): Promise<Hour[]> {
  const where: Where = { startsAt: { greater_than: new Date().toISOString() } }
  if (court !== undefined) where.clinic = { equals: court }
  const hours = (await payload.find({ collection: 'timeSlots', where, sort: 'startsAt', depth: 1, limit, joins: false })).docs
  if (hours.length === 0) return []

  const booked = await payload.find({
    collection: 'bookings',
    where: { timeSlot: { in: hours.map((hour) => hour.id) } },
    select: { timeSlot: true },
    depth: 0,
    pagination: false,
    overrideAccess: true,
  })
  // How many bookings each hour has: the hour's id -> number of bookings.
  const taken = new Map<number, number>()
  for (const booking of booked.docs) {
    const id = booking.timeSlot as number
    taken.set(id, (taken.get(id) ?? 0) + 1)
  }
  return hours.map((hour) => ({
    id: hour.id,
    label: formatSlotTime(hour.startsAt),
    placesLeft: Math.max(0, hour.places - (taken.get(hour.id) ?? 0)),
    court: typeof hour.clinic === 'object' ? { name: hour.clinic.name, slug: hour.clinic.slug } : null,
  }))
}
