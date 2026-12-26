# Decision: an integration

## The question

- **The question:** do we show players where the club is on a map, and from which service?
- **The need or requirement behind it:** someone who booked for the first time has to find the courts.

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | The address as text; no data leaves our site | A player has to look the way up in another app |
| A map from OpenStreetMap | The place at a glance, on our own page | OpenStreetMap receives the user's internet address |
| Confirmations by e-mail (Resend) | A booking a player can find back | An account, a key to keep secret, and real e-mail addresses, while this project allows only made-up ones |

## The decision

- **We chose:** a map from OpenStreetMap on the Contact page.
- **What we installed, and where its settings are:** no package. OpenStreetMap's own embed is in `src/app/(site)/contact/page.tsx`, with the place in its address.
- **How we checked that it does what we expected:** on 26 December 2026 the live Contact page showed the map, with the marker on the Blaarmeersen sports park, in a window 390 px wide.

## Why

- **Why we chose it:** it needs no account and no key: OpenStreetMap's wiki describes the embeddable HTML that anyone may copy. It helps a player at the moment they need it, after booking.
- **What this evidence cannot tell us:** how many players look at a map on our site rather than in their own app.

## Consequences

- **The accounts it needs, and its cost in money and in time:** none, and no money.
- **Who maintains it:** the builder. The place changes only when the club moves.
- **What we give up:** directions. The link under the map opens OpenStreetMap, which has them.
- **How we could leave the service later:** delete the map's section from the Contact page and its lines from the privacy page.
- **The personal data that leaves our site, and whether it needs a cookie banner:** the browser asks OpenStreetMap for the map, so OpenStreetMap receives the user's internet address. The privacy page says so. We did not check whether OpenStreetMap's frame sets cookies.
- **What happens to our site when the service is down:** the frame stays empty. The address above it is text, so it is still there.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| OpenStreetMap wiki: Export, embeddable HTML | https://wiki.openstreetmap.org/wiki/Export | 26 December 2026 |
| OpenStreetMap Foundation: privacy policy | https://osmfoundation.org/wiki/Privacy_Policy | 26 December 2026 |

## Review when

We review it when the club moves, or when the map stops loading on the live site.
