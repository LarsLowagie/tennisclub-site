# Content structure

## Content inventory

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Free hours | When can I play? | Time Slots and Bookings | The editor | Home, each court | written |
| Courts | Which court suits me? | Courts | The editor | Courts, each court | written |
| Lessons | Which lesson fits my level? | Lessons | The editor | Lessons, each lesson | written |
| Trainers | Who gives the lesson? | Trainers | The editor | Each trainer, each lesson | written |
| Prices of membership | What does it cost? | Pages: Membership | The editor | Membership | written |
| Guest price, place, e-mail address | What does a guest pay, and where is it? | Site facts | The editor | Home, Contact, each court | written |

## Content model

| Collection | Its fields |
| --- | --- |
| Courts (`clinics`) | name, slug, day, start and end time, surface, summary |
| Time Slots | court, start, places |
| Bookings | time slot, name, e-mail address, number of players, note |
| Lessons | title, slug, level, day, start and end time, price, group size, summary, what to bring, court, trainers |
| Trainers | name, slug, speciality, about |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Courts and Time Slots | one-to-many |
| Time Slots and Bookings | one-to-many (a slot of a court has one place) |
| Courts and Lessons | one-to-many |
| Lessons and Trainers | many-to-many |

- **Our many-to-many:** lessons and trainers. A lesson's page links to its trainers, and a trainer's page lists all their lessons. It is stored once, on the lesson.
- **Our drawing:**

```mermaid
erDiagram
  COURT ||--o{ TIME_SLOT : has
  TIME_SLOT ||--o{ BOOKING : "is booked by"
  COURT ||--o{ LESSON : hosts
  LESSON }o--|{ TRAINER : "is given by"
```

## Sitemap

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Show the next free hours | A court, Lessons, Membership |
| Courts | `/courts` | Compare the three courts | A court |
| A court | `/courts/court-1` | Book an hour | The confirmation |
| Lessons | `/lessons` | Find a lesson by level | A lesson |
| A lesson | `/lessons/first-strokes` | Decide whether it fits | A trainer, a court, Contact |
| A trainer | `/trainers/nora-claes` | Show who gives it, and what else they give | A lesson |
| Membership | `/membership` | Say what it costs | Courts, Lessons, Contact |
| The club | `/about` | Prepare a first visit | Courts |
| Contact | `/contact` | Say where the club is and how to cancel | OpenStreetMap |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/courts/court-1/booked` |
| The privacy page | `/privacy` |
| The not-found page | Any other address: it says the page was not found and leads to Home and Courts |

## Navigation labels

- **The words in our main menu:** Courts, Lessons, Membership, The club, Contact. The club's name leads home.
- **Why users will understand these words:** they name things at a tennis club, not parts of a website. "The club" instead of "About" says what it is about. Nobody has tested the words yet.

## Each user task, step by step

**Task 1:** book a court for an hour

1. On the home page, the player chooses "Book" next to a free hour. The court's page opens at the form, with that hour chosen.
2. The player gives a name, an e-mail address and the number of players, and sends the form. With a mistake, the form comes back with a message and everything still filled in.
3. The confirmation says that the booking is saved, with the court, the time and the place.

**Task 2:** find a lesson that fits your level

1. On the Lessons page, the player reads what the three levels mean, chooses one and presses "Show lessons".
2. The list shows only the lessons for that level, with day, time, price and trainers.
3. The player opens a lesson and knows where it is, who gives it, what to bring and how to join.
