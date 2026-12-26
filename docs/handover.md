# Hand-over

Everything the next owner of this site needs. It names accounts, never passwords.

## Who owns what

- **Live site:** https://tennisclub-site.vercel.app
- **Repository:** https://github.com/LarsLowagie/tennisclub-site
- **Admin screen:** https://tennisclub-site.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | the code | LarsLowagie |
| Vercel | the live site and its settings | lowagielars-1627 |
| Neon | the database (connected through Vercel) | the same Vercel account |
| Vercel Blob | the images (none are used now) | the same Vercel account |

"The builder" below is the student who made this site. A real club would need a second person in every row.

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | The builder | The builder, as an editor in `/admin` | never |
| Access | The builder. No second person yet, which is a gap | The builder, in `/admin` and in Vercel | never |
| Updates | The builder | The builder, on GitHub | never: no security update has been released since the start |
| Monitoring | No role yet: nobody is warned when the site stops | nobody | never |
| Backup and restore | No role yet: no copy has been made on purpose, and none was put back | The builder, in Neon through Vercel | never |
| Ownership | The builder: all accounts are personal | The builder | never |

- **Who edits which content in `/admin`:** the builder edits everything: Pages, Courts, Time Slots, Lessons, Trainers and the Site facts (place, e-mail address, guest price).
- **How a new editor gets an account:** an editor makes it in `/admin`, under Users, with the new editor's own e-mail address.
- **What needs a developer:** a new field, a new kind of page, the menu, and the look.

**A job that comes back:** the first free hours were made for twelve weeks and end in March 2027. Before then, an editor adds new ones in `/admin`, under Time Slots: choose the court and the start time, and leave Places at 1. Without them, nobody can book.

## Left out, and in which order

1. **Free hours that add themselves.** Without it, the primary task stops when the volunteers forget to add hours.
2. **A warning when the site or the form stops.** Without it, players find the problem before the club does.
3. **A tested restore of the database.** Without it, one mistake can lose every booking.
4. **Cancelling an hour yourself.** Without it, a court stays empty while someone else wants it.
5. **A confirmation by e-mail.** Without it, a player who closes the page has to remember the time.
6. **Signing up for a lesson on the site.** Without it, a player has to ask at the clubhouse.

- **What does not work yet, or could break:** the site has not been tried with a screen reader. It sleeps when nobody visits, so the first page can be slow. The map comes from another service and can be missing.
- **What to do about it:** try booking an hour with a screen reader before a real club uses the site. The contact page gives the place as text, so it still works without the map.

## How you will know it works

- **Bookings per week**, counted in `/admin` under Bookings. If there are 0 in 7 days, book an hour yourself on the live site.
- **Free hours ahead**, on the home page. If it shows fewer than 5, add new hours in `/admin` that day.
- **Page views of the court pages per week**, in Vercel under Analytics. If there are more than 50 views and fewer than 2 bookings, watch someone book and look for what stops them.

How to run, change and deploy the site safely:

- On your own computer: `docs/guides/local-setup.md`.
- The collection for courts is called `clinics` in the code and the database, because the site grew from a starter with a repair clinic. Editors only see "Courts".
- The first content comes from `src/seed/seed.ts`. It runs once per database; after that, change content in `/admin`.
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use
  Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.
- **How a change goes live:** A change to the code goes live through a branch and a pull request
  with its preview and its AI note. Its author waits for the starter's checks, reads what they say,
  and merges it into `main`.
- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on
  GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its
  build runs. A revert leaves the database as it is: a migration that has already run stays.
