// The facts of the club, in one place. The file keeps the starter's name, because the starter's own
// scripts look for it here (scripts/lib/starterTests.mjs).
//
// Meadow Lane Tennis Club is made up, for the course "Building better websites".
//
// The seed (src/seed/seed.ts) copies these facts into the database once. From then on editors change
// them in /admin, and changing this file changes only the site's name and the notices below.

// The site's name: in the header, the footer and every browser tab.
export const SITE_NAME = 'Meadow Lane Tennis Club'

// The browser tab's title. The home page shows the name alone; every other page gives its own part and
// Next.js adds the name after it. Used by src/app/(site)/layout.tsx.
export const SITE_TITLE = { default: SITE_NAME, template: `%s · ${SITE_NAME}` }

// These three go into the Site facts global (src/globals/SiteFacts.ts): every page reads them there.
export const CLUB = {
  place: 'The clubhouse, Meadow Lane 12',
  email: 'hello@meadowlanetennis.example',
  pricingRule: 'Members play for free. A guest pays EUR 5 per hour, at the clubhouse.',
} as const

// Shown on the booking form, in the booking confirmation and on the privacy page. One copy here, so
// the three places can never say it differently.
export const MADE_UP_DATA_NOTICE = 'This is a practice project: use made-up details; no one will contact you.'

// What the booking confirmation page shows after a booking was saved.
export const BOOKING_CONFIRMATION = `Your booking is saved. ${MADE_UP_DATA_NOTICE}`
