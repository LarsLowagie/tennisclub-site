// What this is: the bottom of every page: what Meadow Lane Tennis Club is, the small print links (with Contact,
// where the place and the e-mail address are), and one honest line saying the site is a made-up example.
//
// It reads nothing from the database on purpose: it is on every page, the "not found" page too, and
// that page must still work when the database does not answer. That is why the place and the e-mail
// are on the Contact page (from the Site facts global in /admin), not here.
//
// What to change for your own site: the short description, the links and the last line, below.
import Link from 'next/link'
import { SITE_NAME } from '@/content/campus-cycle'

const LINKS = [
  { href: '/about', label: 'The club' },
  { href: '/membership', label: 'Membership' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
]

export function Footer() {
  return (
    <footer className="on-court mt-section bg-ink text-canvas">
      <div className="mx-auto grid max-w-page gap-block px-gutter py-12 sm:grid-cols-[2fr_1fr]">
        <div className="grid content-start gap-2">
          <p className="font-heading text-xl font-bold">{SITE_NAME}</p>
          <p className="max-w-[32ch] text-canvas/85">Three courts, lessons for every level, and a clubhouse with coffee.</p>
        </div>
        <nav aria-label="Footer" className="grid content-start gap-2">
          <h2 className="text-sm font-bold">More</h2>
          <ul className="grid gap-1">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-11 items-center text-canvas">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="border-t border-canvas/40 pt-6 text-sm text-canvas/85 sm:col-span-2">
          {SITE_NAME} is a fictional club, made for the course Building better websites. Personal code: BW-4Y48.
        </p>
      </div>
    </footer>
  )
}
