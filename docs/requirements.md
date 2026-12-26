# Requirements

What the site must do, written so that someone else can check it on the live site,
https://tennisclub-site.vercel.app. Use made-up details for every booking.

The needs behind these requirements are assumptions about a made-up club. No real players were asked.

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | A player can book a free hour on a court for 2 to 4 players and sees that it is saved | Task 1: "I want to be sure we have a court" | On the home page, choose "Book" next to a free hour. Fill in a made-up name and e-mail address, choose 2 players and send. The page says "Your booking is saved." with the court, the time and the place | passed, 26 December 2026 |
| R2 | An hour that is booked cannot be booked by a second group | Task 1: two groups must never share a court | After R1, open the same court's page. That hour says "Full" and cannot be chosen, and it is gone from the list on the home page | passed, 26 December 2026 |
| R3 | A player who makes a mistake learns what is wrong and loses nothing they typed | Task 1: "I do not want to start again" | On a court's page, choose an hour, fill in a name and "abc" as e-mail address, and send. A message names each field with a problem; the hour and the name are still there | passed, 26 December 2026 |
| R4 | A player can see only the lessons for their level, and share that list | Task 2: "Which lesson is for me?" | On `/lessons`, choose Beginner and "Show lessons". The list has 2 lessons, First strokes and Rally hour, and the address ends in `?level=beginner` | passed, 26 December 2026 |
| R5 | A player can go from a lesson to its trainers, and from a trainer to all their lessons | Task 2: "What else does this trainer give?" | On `/lessons/rally-hour`, follow Idris Maes. The page lists 3 lessons, among them Rally hour; follow it back | passed, 26 December 2026 |
| R6 | Both tasks can be done with the keyboard alone, and it is always visible where the keyboard is | Players who do not use a mouse | Do R1 and R4 with Tab, the arrow keys and Enter. Every stop has a visible ring and nothing traps the keyboard | passed, 26 December 2026, in a Chromium browser on a laptop |
| R7 | Every page can be read on a phone without scrolling sideways | Players look for a court on their phone | Open every page in the menu and the footer in a window 390 px wide. No page scrolls sideways | passed, 26 December 2026, in a laptop browser set to 390 px, not on a real phone |
| R8 | Nobody but the club's editors can read who booked | Players give a name and an e-mail address | Without logging in, open `/api/bookings`. The answer says that you are not allowed to do this, and shows no name | passed, 26 December 2026 |
| R9 | A player can read what is kept about them, why and for how long | Trust, before filling in a form | Open "Privacy" in the footer. It names what the form saves, who sees it, how long it is kept, the page counting and the map | passed, 26 December 2026 |
