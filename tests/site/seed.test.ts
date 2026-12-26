// The club's first content: the hours are right in winter and in summer, and an editor's change stays.
import { describe, expect, it } from 'vitest'
import { formatSlotTime } from '../../src/lib/format'
import { courtHours, seed } from '../../src/seed/seed'
import { getTestPayload } from '../setup/payload'

describe('the hours of a court', () => {
  it('start on the same Brussels hour before and after the clock changes', () => {
    // Summer time starts on Sunday 28 March 2027, inside these twelve weeks.
    const hours = courtHours({ day: 'Sunday', startTime: '10:00', endTime: '12:00' }, new Date('2027-03-01T12:00:00Z'))
    expect(hours).toHaveLength(24)
    expect(hours.every((hour) => /^Sunday .*, 1[01]:00$/.test(formatSlotTime(hour)))).toBe(true)
  })
})

describe('the seed', () => {
  it('replaces the starter text once, and never touches what an editor changed after that', async () => {
    const payload = await getTestPayload()
    await payload.create({ collection: 'pages', data: { title: 'Old title', slug: 'about' } })
    await seed(payload, { replace: true })
    const about = async () => (await payload.find({ collection: 'pages', where: { slug: { equals: 'about' } } })).docs[0]
    expect((await about()).title).toBe('The club')

    await payload.update({ collection: 'pages', id: (await about()).id, data: { title: "An editor's title" } })
    expect(await seed(payload)).toMatchObject({ created: 0 })
    expect((await about()).title).toBe("An editor's title")
    // Every lesson has a trainer and a court.
    const lessons = (await payload.find({ collection: 'lessons', depth: 0 })).docs
    expect(lessons).toHaveLength(5)
    expect(lessons.every((lesson) => lesson.trainers.length > 0 && lesson.court)).toBe(true)
  })
})
