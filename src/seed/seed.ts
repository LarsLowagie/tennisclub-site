// The seed: puts the club's first content into a database, so the site has its pages, courts, hours,
// lessons and trainers from its first day.
//
// It runs ONCE PER DATABASE: after a run that finished, src/seed/exampleFlag.ts notes it in the
// database, and every later run (each production build has one) adds nothing. So whatever editors
// change or delete in /admin stays that way.
//
// The first run also replaces the starter's own page texts, which this site had before it became a
// tennis club (`replace`). `npm run seed -- --again` only adds back what is missing.
import type { CollectionSlug, Payload } from 'payload'
import { CLUB, MADE_UP_DATA_NOTICE, SITE_NAME } from '../content/campus-cycle'
import { SITE_TIME_ZONE } from '../lib/format'
import { richText } from './richText'

// false: only the first editor account is created, no content.
export const ADD_EXAMPLE_CONTENT = true

export const PAGES = [
  {
    title: SITE_NAME,
    slug: 'home',
    intro: 'Three courts and a clubhouse. Pick a free hour, bring a friend, and play.',
  },
  {
    title: 'The club',
    slug: 'about',
    intro: 'A small club where you can get a court this week, whatever your level.',
    body: richText([
      { heading: 'What we are' },
      { paragraph: `${SITE_NAME} has three courts and a clubhouse, run by volunteers. We keep it small on purpose: members know each other, and there is nearly always a free hour in the week.` },
      { heading: 'Your first visit' },
      { paragraph: ['Book an hour on the ', { text: 'Courts page', url: '/courts' }, ' and come ten minutes early. Someone at the clubhouse shows you the changing rooms and your court.'] },
      { list: ['No racket yet? Write it in the note when you book, and borrow one of ours.', 'Wear sports shoes with a flat sole. Running shoes with deep grooves damage the courts.', 'Balls are on the shelf at the clubhouse. Put them back when you leave.'] },
      { heading: 'House rules' },
      { list: ['Leave the court on time: the next players may be waiting.', 'Sweep Court 3 after you play.', 'Cannot come? Tell us, so someone else can have your hour.'] },
      { heading: 'A made-up club' },
      { paragraph: `${SITE_NAME} does not exist. This site was made for the course Building better websites, to show how a small club could let people book a court.` },
    ]),
  },
  {
    title: 'Membership',
    slug: 'membership',
    intro: 'Play as often as you like for one price a year, or come as a guest first.',
    body: richText([
      { heading: 'What it costs' },
      { list: ['Adults: EUR 140 a year.', 'Students and under 18: EUR 70 a year.', 'A family at one address: EUR 290 a year.', 'Guests: EUR 5 per hour, with no membership.'] },
      { paragraph: 'You pay at the clubhouse. This site never asks for money or a card number.' },
      { heading: 'What you get' },
      { list: ['Free hours on all three courts.', 'Lessons at the price on the lesson page. Guests can join a lesson too.', 'A racket to borrow while you look for your own.'] },
      { heading: 'Not sure yet?' },
      { paragraph: ['Come and play once as a guest. ', { text: 'Book an hour', url: '/courts' }, ' or ', { text: 'find a lesson for your level', url: '/lessons' }, ', and decide after that.'] },
      { heading: 'How to join' },
      { paragraph: ['Tell someone at the clubhouse, or ', { text: 'write to us', url: '/contact' }, '. A membership runs for twelve months from the day you join and does not renew by itself.'] },
    ]),
  },
  {
    title: 'Contact',
    slug: 'contact',
    intro: 'Ask about a court, a lesson or membership, or cancel an hour you booked.',
    body: richText([
      { heading: 'To cancel an hour' },
      { paragraph: 'Write to us with your name and the day and time you booked. A volunteer takes the booking out, and the hour is free again for someone else.' },
      { heading: 'Before you write' },
      { paragraph: 'This site is a practice project. The e-mail address ends in .example, a name set aside for examples, so nothing sent to it arrives anywhere.' },
    ]),
  },
  // When you add a field to the booking form or another outside service, change this page in /admin too.
  {
    title: 'Privacy',
    slug: 'privacy',
    intro: 'What this site keeps about you, why, who can see it and for how long.',
    body: richText([
      { heading: 'What the booking form saves' },
      { paragraph: 'When you book an hour, the site saves your name, your e-mail address, the hour you chose, the number of players and your note, if you wrote one. It saves them to keep the court for you.' },
      { heading: 'Who can see it' },
      { paragraph: "Only the site's editors, who log in to /admin." },
      { heading: 'How long it is kept' },
      { paragraph: 'Until an editor deletes it.' },
      { heading: 'Stopping spam' },
      { paragraph: 'When you send a form, the site keeps a scrambled code made from your internet (IP) address, for one hour, to stop anyone who sends forms too often. The address itself is not stored.' },
      { heading: 'Counting page views' },
      { paragraph: 'The site uses Vercel Web Analytics to count which pages are opened. It sets no cookies. It never receives your name, your e-mail address or your note. After a booking, your browser remembers until you close the tab that the booking was counted.' },
      { heading: 'The map' },
      { paragraph: 'The Contact page shows a map from openstreetmap.org. When it loads, OpenStreetMap receives your internet address.' },
      { heading: 'Cookies' },
      { paragraph: 'This site sets cookies only for editors who log in to /admin: one to keep them logged in, and one that remembers the look they chose.' },
      { heading: 'A practice project' },
      { paragraph: MADE_UP_DATA_NOTICE },
    ]),
  },
]

// The courts, each with the hours of its own day.
const COURTS = [
  { name: 'Court 1', slug: 'court-1', day: 'Saturday', startTime: '10:00', endTime: '13:00', surface: 'Indoor hard court', summary: 'The court next to the clubhouse. The bounce is even and the light is good, so it suits a first game.' },
  { name: 'Court 2', slug: 'court-2', day: 'Wednesday', startTime: '19:00', endTime: '21:00', surface: 'Indoor hard court, with lights', summary: 'The evening court, for a game after work or class. The lights go on by themselves.' },
  { name: 'Court 3', slug: 'court-3', day: 'Sunday', startTime: '10:00', endTime: '12:00', surface: 'Outdoor clay, with lights', summary: 'Our only clay court. The ball bounces higher and slower, so rallies are longer. In heavy rain it is closed.' },
] as const

const TRAINERS = [
  { name: 'Nora Claes', slug: 'nora-claes', speciality: 'First lessons and footwork', about: 'Nora started playing at 31 and remembers exactly what is hard at the beginning. In a first lesson you learn one stroke and play a real rally with it.' },
  { name: 'Idris Maes', slug: 'idris-maes', speciality: 'Serve and doubles', about: 'Idris plays doubles in the regional league. The lessons are short drills followed by points, so you use a new stroke the same evening.' },
  { name: 'Lotte Peeters', slug: 'lotte-peeters', speciality: 'Match tactics', about: 'Lotte trained juniors for ten years. You play matches, and between games you talk about one decision you could make differently.' },
] as const

const LESSONS = [
  { title: 'First strokes', slug: 'first-strokes', level: 'beginner', day: 'Monday', startTime: '18:00', endTime: '19:00', price: 12, groupSize: 6, court: 'court-1', trainers: ['nora-claes'], summary: 'Learn to hit the ball over the net and keep it in. You need no experience.', bring: 'Sports shoes with a flat sole and water. You can borrow a racket.' },
  { title: 'Rally hour', slug: 'rally-hour', level: 'beginner', day: 'Thursday', startTime: '18:00', endTime: '19:00', price: 12, groupSize: 8, court: 'court-2', trainers: ['nora-claes', 'idris-maes'], summary: 'You know the strokes. Now play longer rallies, with two trainers on the court.', bring: 'Sports shoes with a flat sole and water. You can borrow a racket.' },
  { title: 'A serve you can trust', slug: 'a-serve-you-can-trust', level: 'improver', day: 'Tuesday', startTime: '19:00', endTime: '20:30', price: 16, groupSize: 6, court: 'court-2', trainers: ['idris-maes'], summary: 'Build a second serve that lands in, so you stop giving points away.', bring: 'Your own racket and water.' },
  { title: 'Doubles evening', slug: 'doubles-evening', level: 'improver', day: 'Friday', startTime: '19:00', endTime: '20:30', price: 14, groupSize: 8, court: 'court-1', trainers: ['idris-maes', 'lotte-peeters'], summary: 'Where to stand, who takes the middle ball, and how to talk to your partner.', bring: 'Your own racket and water. Come alone or with a partner.' },
  { title: 'Match play', slug: 'match-play', level: 'competitive', day: 'Thursday', startTime: '19:30', endTime: '21:00', price: 18, groupSize: 4, court: 'court-1', trainers: ['lotte-peeters'], summary: 'Play sets under pressure and work on one tactical choice each week.', bring: 'Your own racket, water and the wish to lose a few points while you learn.' },
] as const

const WEEKS = 12
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/**
 * The start of every hour of a court for the coming weeks, from tomorrow on. The hours are the clock's
 * in Brussels; the database keeps world time (UTC), one hour behind in winter and two in summer.
 */
export function courtHours({ day, startTime, endTime }: { day: string; startTime: string; endTime: string }, from: Date): Date[] {
  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: SITE_TIME_ZONE, hour: '2-digit', hourCycle: 'h23' })
  const hours: Date[] = []
  for (let ahead = 1; ahead <= WEEKS * 7; ahead += 1) {
    const date = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate() + ahead))
    if (WEEKDAYS[date.getUTCDay()] !== day) continue
    for (let hour = Number.parseInt(startTime, 10); hour < Number.parseInt(endTime, 10); hour += 1) {
      const winter = new Date(date.getTime() + (hour - 1) * 3_600_000)
      hours.push(Number(clock.format(winter)) === hour ? winter : new Date(winter.getTime() - 3_600_000))
    }
  }
  return hours
}

export type SeedResult = { created: number; skipped: number }

/** Adds the club's content that is missing. With `replace`, the pages and facts that exist get its text too. */
export async function seed(payload: Payload, { replace = false, now = new Date() }: { replace?: boolean; now?: Date } = {}): Promise<SeedResult> {
  const result: SeedResult = { created: 0, skipped: 0 }

  // overrideAccess: true - the seed is the site's own code, not a request from a user, so there is no
  // logged-in editor to check.
  async function find(collection: CollectionSlug, slug: string): Promise<number | undefined> {
    const found = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0, overrideAccess: true })
    return found.docs[0]?.id as number | undefined
  }
  // Creates a record only when it is missing, and returns its id either way.
  async function keepOrCreate(collection: CollectionSlug, slug: string, create: () => Promise<{ id: number }>): Promise<number> {
    const existing = await find(collection, slug)
    if (existing !== undefined) {
      result.skipped += 1
      return existing
    }
    result.created += 1
    return (await create()).id
  }

  for (const page of PAGES) {
    const existing = await find('pages', page.slug)
    if (existing !== undefined && replace) {
      await payload.update({ collection: 'pages', id: existing, data: page, overrideAccess: true })
      result.created += 1
    } else {
      await keepOrCreate('pages', page.slug, () => payload.create({ collection: 'pages', data: page, overrideAccess: true }))
    }
  }

  // A global always "exists": an empty price rule means it was never filled in.
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0, overrideAccess: true })
  if (replace || !facts.pricingRule) {
    await payload.updateGlobal({ slug: 'site-facts', data: { ...CLUB }, overrideAccess: true })
    result.created += 1
  } else {
    result.skipped += 1
  }

  for (const court of COURTS) {
    // The hours belong to a new court only: a court an editor kept has the hours that editor chose.
    await keepOrCreate('clinics', court.slug, async () => {
      const created = await payload.create({ collection: 'clinics', data: court, overrideAccess: true })
      for (const startsAt of courtHours(court, now)) {
        await payload.create({ collection: 'timeSlots', data: { clinic: created.id, startsAt: startsAt.toISOString(), places: 1 }, overrideAccess: true })
      }
      return created
    })
  }

  for (const trainer of TRAINERS) {
    await keepOrCreate('trainers', trainer.slug, () => payload.create({ collection: 'trainers', data: trainer, overrideAccess: true }))
  }
  for (const { court, trainers, ...lesson } of LESSONS) {
    await keepOrCreate('lessons', lesson.slug, async () => {
      const ids = await Promise.all(trainers.map((slug) => find('trainers', slug)))
      return payload.create({
        collection: 'lessons',
        data: { ...lesson, court: await find('clinics', court), trainers: ids.filter((id) => id !== undefined) },
        overrideAccess: true,
      })
    })
  }

  return result
}
