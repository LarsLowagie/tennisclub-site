# Decision: analytics

## The question

- **The question:** do we measure how the site is used, and with which tool?
- **The need or requirement behind it:** we want to see whether people who open a court's page also book (requirement R1).

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | Nothing to explain on the privacy page | We cannot see whether anyone opens a court's page |
| Vercel Web Analytics | Views per page, on the account the site already runs on | Nothing on the free plan; one line on the privacy page |
| Matomo | More detail, and the numbers stay with us | A server that someone has to host and update |

## The decision

- **We chose:** Vercel Web Analytics.
- **What we installed, and where its settings are:** the starter already had the package. We switched Web Analytics on for the project in Vercel and set `NEXT_PUBLIC_ANALYTICS` to `vercel` for production. The code is in `src/lib/analytics.ts`.
- **How we checked that it does what we expected:** on 26 December 2026 the live Contact page sent its page view and got the answer 200, and Vercel counted 23 page views that day. All of them were our own test.

## Why

- **Why we chose it:** it needs no second account and no cookie. Vercel's privacy page says that visitors are recognised by a hash made from the request, which is thrown away after 24 hours. Its pricing page includes 50,000 events a month on the free Hobby plan, far more than a small club needs.
- **What this evidence cannot tell us:** whether page views alone explain why someone does not book.

## Consequences

- **Its cost in money and in time:** no money; a few minutes a month to read it.
- **Who maintains it:** the builder.
- **What we give up:** the free plan does not record our own events, such as a saved booking. We compare page views with the bookings in `/admin` by hand. Numbers are kept for one month.
- **How we could leave the tool later:** remove `NEXT_PUBLIC_ANALYTICS`, switch Web Analytics off in Vercel, and change the privacy page.
- **The data it collects about our users, and whether it needs a cookie banner:** the page, the site someone came from, the country, and the kind of device and browser. It sets no cookies, so we show no banner. The privacy page names it. We are not lawyers and did not ask one.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| Vercel Web Analytics: pricing and limits | https://vercel.com/docs/analytics/limits-and-pricing | 26 December 2026 |
| Vercel Web Analytics: privacy | https://vercel.com/docs/analytics/privacy-policy | 26 December 2026 |

## Review when

We review it when the club wants to know at which step people stop booking, because page views cannot show that.
