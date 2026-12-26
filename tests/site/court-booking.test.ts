// The primary task, booking a court: what is saved, and what is refused.
import { beforeAll, describe, expect, it } from 'vitest'
import type { Payload } from 'payload'
import { createBooking } from '../../src/tasks/book-slot/createBooking'
import { getTestPayload } from '../setup/payload'

let payload: Payload
let slot: number
const now = new Date('2030-01-01T09:00:00Z')

function form(changes: Record<string, string> = {}) {
  const data = new FormData()
  const values = { clinic: 'test-court', timeSlot: String(slot), name: 'Test Person', email: 'test@example.com', note: '', players: '2', ...changes }
  for (const [name, value] of Object.entries(values)) data.set(name, value)
  return data
}

beforeAll(async () => {
  payload = await getTestPayload()
  const court = await payload.create({
    collection: 'clinics',
    data: { name: 'Test court', slug: 'test-court', day: 'Saturday', startTime: '10:00', endTime: '12:00', summary: 'A court for the tests.' },
  })
  slot = (await payload.create({ collection: 'timeSlots', data: { clinic: court.id, startsAt: '2030-01-05T09:00:00Z', places: 1 } })).id
})

describe('booking a court', () => {
  it.each(['', '1', '5', '2.5', 'two'])('refuses %j as the number of players and saves nothing', async (players) => {
    const result = await createBooking(form({ players }), { payload, ip: '10.0.0.1', now })
    expect(result).toMatchObject({ ok: false, field: 'players', values: { name: 'Test Person' } })
    expect((await payload.count({ collection: 'bookings' })).totalDocs).toBe(0)
  })

  it('saves the booking with its players, and then refuses the same hour to the next group', async () => {
    const saved = await createBooking(form({ players: '4' }), { payload, ip: '10.0.0.1', now })
    expect(saved.ok).toBe(true)
    const [booking] = (await payload.find({ collection: 'bookings', depth: 0 })).docs
    expect(booking).toMatchObject({ players: 4, timeSlot: slot })

    const second = await createBooking(form({ name: 'Second Person' }), { payload, ip: '10.0.0.2', now })
    expect(second).toMatchObject({ ok: false, field: 'timeSlot' })
    expect((await payload.count({ collection: 'bookings' })).totalDocs).toBe(1)
  })
})
