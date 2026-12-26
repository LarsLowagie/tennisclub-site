# Test report

What you learned by watching people use your site. It is read by whoever decides whether the site can
go live, and later by whoever improves it.

## What was tested, and how

- **Task:** "You want to play tennis with one friend. Book a court for an hour. Use a made-up name and e-mail address."
- **Who took part:** TODO: no name; say what they had seen of the site before
- **Success:** the page "Booking saved" is open, for the hour that was meant, without help
- **Version of the site:** the live site, https://tennisclub-site.vercel.app
- **Device and browser:** TODO:
- **Place:** TODO:
- **Date of the test:** TODO: day, month and year

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | TODO: | TODO: | TODO: |

## What we changed, and the retest

- **Finding:** TODO: the number of the finding in the table above
- **Fixed or not fixed:** TODO: with the reason
- **What we changed:** TODO:
- **Pull request:** TODO: its number after a #

## The release check

- **Device and browser:** a Windows laptop with a Chromium browser, on its normal internet connection. This was a check in lab conditions, by the AI assistant that helped build the site, on 26 December 2026.
- **What we found with the keyboard only, and at phone width:** both tasks can be done on the live site with the keyboard only, and every stop has a visible ring. In a window 390 px wide, no page scrolls sideways.
- **Our decision:** TODO: release, release with a named follow-up, or hold

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| A screen reader | The free hours or the messages of the form may be read in a confusing order |
| A real phone, and browsers other than Chromium | The list of players opens in the phone's own picker, which we have not seen |
| A slow connection | The site sleeps when nobody visits, so the first page may take long enough for someone to leave |
