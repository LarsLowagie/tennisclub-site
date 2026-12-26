# Design rationale

## Sketches

- **Our sketches:** none were drawn on paper. The design was made directly in code and looked at in the browser at 390 px and 1100 px.
- **What we changed between them:** the home page first led to the list of courts. It now lists the free hours themselves, so a player skips a page.

## Palette and type

The names are those in `src/app/(site)/globals.css`.

| Colour (its name and value) | What it is used for |
| --- | --- |
| ink, `#17352c` | Text, lines and the footer |
| purple, `#1b6149` (the green of the court) | The opening of the home page, the top line of cards, the open page in the menu |
| mint, `#d9ef45` (the ball) | The main button |
| link, `#8f3517` (clay) | Links and the focus ring |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| ink | white | 13.3 | WCAG formula, in a script |
| link | white | 7.8 | the same |
| soft ink, `#4a6158` | white | 6.7 | the same |
| ink | mint (button) | 10.4 | the same |
| white | court green | 7.4 | the same |
| mint | court green | 5.7 | the same |

- **Our fonts and sizes:** Barlow Condensed for headings and times, Barlow for text at 17 px. Both are free.
- **Why these colours and fonts fit our users:** they come from a court: green, white lines, a yellow ball, clay. The narrow headings read like a scoreboard and keep a day and a time on one line on a phone.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | The drawing goes under the buttons; each free hour stacks its time, court and link | Text left and drawing right; each free hour is one row |
| A court | Facts first, then the form, one hour per row | The form left, with two hours per row, and the facts right |

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Fewer steps to the goal | "Book" opens the form with that hour already chosen | Home |
| Recognition rather than recall | Each level is explained next to the filter | Lessons |
| Never by colour alone | A booked hour says "Full" and cannot be chosen; the open page in the menu also has a line | A court, the menu |

## Forms and feedback

**Form:** Book an hour, on each court's page

| State | What the user sees |
| --- | --- |
| Empty | Labels that say which fields are required, and a notice to use made-up details |
| Pending | The button says "Saving your booking…" and cannot be pressed again |
| Invalid | A box at the top names each problem and links to its field; everything typed stays |
| Full | The hour says "Full" and cannot be chosen |
| Failed | A box says that the booking was not saved, or that we cannot tell because the connection was lost |
| Repeated | Sending the same form again gives the same booking, never a second one |
| Saved | A page that says "Your booking is saved." with the court, the time and the place |

## What makes it our own

- **What differs from the starter:** the colours, both fonts, straight lines instead of rounded cards with offset shadows, a court drawn in code instead of photos, the home page's list of free hours, the lessons and trainers, and every word.
- **What we kept from the starter, and why it fits our users:** the way the booking form handles mistakes and lost connections, because a player must always know whether the court is theirs.
