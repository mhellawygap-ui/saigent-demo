# ReachGo marketing website
Static site, built by `node build.mjs` into `dist/` (Vercel runs this on every deployment).

- `src/pages.mjs` every English page. `src/layout.mjs` header, menus and footer, shared by both languages
- `src/ar-text.mjs` the Arabic for every English sentence. `src/ar-auto.mjs` builds each Arabic page from its English page
- `src/ar.mjs` the Arabic homepage, platform page and riyal price cards, written by hand
- `src/lib.mjs` photo list (Pexels ids) and product previews, `src/site.css` brand styles
- `src/books.mjs` the four Excel templates
- `api/enquiry.js` form handler

## Two languages, one structure
The build stops, and nothing is published, when:
- an English page has no Arabic page
- an English sentence has no Arabic in `src/ar-text.mjs`
- an English page links somewhere its Arabic page does not
- any internal link is broken

To add or change text: edit `src/pages.mjs`, run `node build.mjs`, then add the Arabic for each sentence it lists.

## Versions and going back
Every published version is a commit on the branch `reachgo-website`, and the main ones are tagged (`git tag -n`). What changed is in `CHANGELOG.md`.
- See an old version: `git checkout v0.5`
- Bring it back: `git revert <commit>` for one change, or publish the old tag's commit from Vercel (Deployments > Promote)
- Work on something new in its own branch, then merge it into `reachgo-website`

## Switch on the forms
Set `ENQUIRY_WEBHOOK_URL` in Vercel (Project > Settings > Environment Variables) to a CRM, Make, Zapier or Slack webhook, then redeploy. Update the privacy notice first: it says forms are not connected.

## Open the site to search engines (after approval)
Remove the `X-Robots-Tag` header in `vercel.json`, the `robots` meta tag and the pre-launch banner in `src/layout.mjs`, and the `Disallow` line in `build.mjs`.

## Rabeh, the AI chat
- `api/rabeh.js` his personality, rules and the AI call. `src/rabeh.js` and `src/rabeh.css` the chat window and reactions. `src/art/rabeh/` his ten poses.
- He answers from the site's own text: the build writes it to `api/_kb.js`. After changing page text run `node build.mjs` and commit that file.
- AI runs through Vercel AI Gateway with the project's own sign-in, so there is no key to store. The Vercel team needs a payment card on file. Until then he uses the ready-made answers in `src/brain.mjs`, marked as such.
- Optional variable: `RABEH_MODEL` (default `anthropic/claude-haiku-5.5`).

## Reviews, partners and videos
- `src/reviews.mjs`: add a real, written-approved review to `REVIEWS` and the review cards replace the "judge us" cards everywhere. Put photos in `src/art/reviews/`.
- Partners are in the same file. Phrase and Apollo are shown as text until their logo files and permission are in hand.
- `src/videos.mjs`: paste each YouTube video id into `yt` and the page plays from YouTube. Until then it plays the copies in `src/video/`.
