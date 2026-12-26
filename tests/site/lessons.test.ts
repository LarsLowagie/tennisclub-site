// The second task, finding a lesson: the levels, and the many-to-many read from both sides.
import { describe, expect, it } from 'vitest'
import { findLevel } from '../../src/lib/levels'
import { getTestPayload } from '../setup/payload'

describe('the level in the address', () => {
  it('knows the three levels and nothing else', () => {
    expect(findLevel('beginner')?.label).toBe('Beginner')
    for (const other of ['', 'Beginner', 'expert', undefined, ['beginner', 'improver']]) expect(findLevel(other)).toBeUndefined()
  })
})

describe('lessons and trainers', () => {
  it('shows a lesson with two trainers on both trainers, without storing it twice', async () => {
    const payload = await getTestPayload()
    const trainer = (name: string) =>
      payload.create({ collection: 'trainers', data: { name, slug: name.toLowerCase(), speciality: 'Serve', about: 'A trainer for the tests.' } })
    const [ana, bo] = [await trainer('Ana'), await trainer('Bo')]
    const lesson = async (title: string, trainers: number[]) =>
      payload.create({
        collection: 'lessons',
        data: { title, slug: title.toLowerCase(), level: 'beginner', day: 'Monday', startTime: '18:00', endTime: '19:00', price: 10, groupSize: 6, summary: 'For the tests.', trainers },
      })
    await lesson('Shared', [ana.id, bo.id])
    await lesson('Solo', [ana.id])

    const titles = async (id: number) =>
      ((await payload.findByID({ collection: 'trainers', id, depth: 1 })).lessons?.docs ?? []).map((doc) => (typeof doc === 'object' ? doc.title : doc)).sort()
    expect(await titles(ana.id)).toEqual(['Shared', 'Solo'])
    expect(await titles(bo.id)).toEqual(['Shared'])
  })
})
