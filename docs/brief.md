# Project brief

## What the site is for

- **The promise:** Meadow Lane Tennis Club helps people who want to play tennis to get a court for an hour, so that the club's volunteers know who is coming without answering messages.
- **Who runs it:** a small group of volunteers. One of them keeps the site's content up to date.
- **What it offers:** three courts with free hours each week, five weekly lessons for three levels, and membership or a guest price.
- **Real or made up:** made up, for the course Building better websites. The map shows a real place, the Blaarmeersen sports park in Ghent, only as an example of where the club could be.

## Its users

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| A player, member or guest | Get a court for an hour with one to three others | A booked hour on a court, and a page that says so |
| Someone who wants to learn or improve | Find out which lesson fits their level | The day, time, price and trainer of a lesson that fits |
| A volunteer of the club | See who comes, and keep hours and lessons right | An up-to-date list of bookings in `/admin` |

## The two tasks, ranked

1. **Task 1 (the primary task):** book a court for an hour
   - **Type:** transactional
   - **Outcome:** the player has an hour on a court that nobody else can book, and a confirmation with the court, the time and the place
   - **When it fails:** two groups stand on the same court, or a player comes for nothing
2. **Task 2:** find a lesson that fits your level
   - **Type:** informational
   - **Outcome:** the player knows which lesson fits, and when, where, with whom and for how much
   - **When it fails:** a player joins a lesson that is too hard or too easy, or has to ask at the clubhouse

**Why task 1 must work first:** Only the site knows which hours are still free, so a player has no other way to be sure of a court. Someone who cannot find a lesson can still ask at the clubhouse. A booking that fails costs two groups their evening.

## Constraints

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- One person builds and maintains the site.

## Not in this version

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Signing up for a lesson on the site | Two forms would split the work before the first one is tested | Volunteers get more than five lesson requests a week |
| A confirmation by e-mail | It needs an e-mail service and real addresses, and this project uses made-up ones | A real club takes the site over |
| Cancelling a booking yourself | It needs a safe link or an account; now a volunteer does it in `/admin` | More than one booking in ten is cancelled |
