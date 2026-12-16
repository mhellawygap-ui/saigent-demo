# ReachGo marketing website
Static site, built by `node build.mjs` into `dist/` (Vercel runs this on every deployment).

- `src/pages.mjs` English pages, `src/ar.mjs` Arabic pages, `src/layout.mjs` header, footer and menus
- `src/lib.mjs` photo list (Pexels ids) and product previews, `src/site.css` brand styles
- `src/books.mjs` the four Excel templates
- `api/enquiry.js` form handler

## Switch on the forms
Set `ENQUIRY_WEBHOOK_URL` in Vercel (Project > Settings > Environment Variables) to a CRM, Make, Zapier or Slack webhook, then redeploy. Update the privacy notice first: it says forms are not connected.

## Open the site to search engines (after approval)
Remove the `X-Robots-Tag` header in `vercel.json`, the `robots` meta tag and the pre-launch banner in `src/layout.mjs`, and the `Disallow` line in `build.mjs`.

## Rabeh, the AI chat
- `api/rabeh.js` his personality, rules and the AI call. `src/rabeh.js` and `src/rabeh.css` the chat window and reactions. `src/art/rabeh/` his ten poses.
- He answers from the site's own text: the build writes it to `api/_kb.js`. After changing page text run `node build.mjs` and commit that file.
- AI runs through Vercel AI Gateway with the project's own sign-in, so there is no key to store. The Vercel team needs a payment card on file. Until then he uses the ready-made answers in `src/rabeh.js`, marked as such.
- Optional variable: `RABEH_MODEL` (default `anthropic/claude-haiku-5.5`).

## Reviews, partners and videos
- `src/reviews.mjs`: add a real, written-approved review to `REVIEWS` and the review cards replace the "judge us" cards everywhere. Put photos in `src/art/reviews/`.
- Partners are in the same file. Phrase and Apollo are shown as text until their logo files and permission are in hand.
- `src/videos.mjs`: paste each YouTube video id into `yt` and the page plays from YouTube. Until then it plays the copies in `src/video/`.
