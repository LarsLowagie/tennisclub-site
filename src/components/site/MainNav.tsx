'use client'

// What this is: the main menu, one list of links. The link of the page you are on gets a green line
// under it and aria-current, so both sighted users and screen readers know where they are.
// On a phone the links wrap onto a second row instead of hiding behind a menu button: a few short links
// fit, and links you can see need no extra tap.
//
// What to change for your own site: the LINKS list (the text and where each link goes).
// With the optional members' area on (src/lib/membersArea.ts), Header.tsx passes `account`, and the menu
// gets one more link: "My bookings" for a member who is logged in, "Log in" for everyone else. While the
// area is off the menu is exactly the links below.
// 'use client' because it asks for the address that is open (usePathname). The server still sends the
// finished menu as HTML, so it also works without JavaScript.
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '/courts', label: 'Courts' },
  { href: '/lessons', label: 'Lessons' },
  { href: '/membership', label: 'Membership' },
  { href: '/about', label: 'The club' },
  { href: '/contact', label: 'Contact' },
]

const ACCOUNT_LINK = { href: '/account', label: 'My bookings' }
const LOGIN_LINK = { href: '/account/login', label: 'Log in' }

// "page": this exact page is open. "true": a page inside this part of the site is open, for example
// one clinic's page under Courts.
function currentFor(href: string, pathname: string): 'page' | 'true' | undefined {
  if (pathname === href) return 'page'
  if (href === '/') return undefined
  if (pathname.startsWith(`${href}/`)) return 'true'
  return undefined
}

export function MainNav({ account = false, loggedIn = false }: { account?: boolean; loggedIn?: boolean }) {
  const pathname = usePathname() ?? ''
  const links = account ? [...LINKS, loggedIn ? ACCOUNT_LINK : LOGIN_LINK] : LINKS
  return (
    <nav aria-label="Main">
      <ul className="flex flex-wrap gap-x-1 gap-y-2">
        {links.map(({ href, label }) => {
          const current = currentFor(href, pathname)
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current}
                className={cn(
                  'flex min-h-11 items-center px-3 font-semibold text-ink no-underline',
                  current ? 'border-b-4 border-purple font-bold' : 'border-b-4 border-transparent hover:border-line',
                )}
              >
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
