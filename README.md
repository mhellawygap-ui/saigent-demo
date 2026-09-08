# Saigent — interactive demo

A working demo of the Saigent outbound platform, running entirely in the browser on simulated data.
Every module in the backend specification is present and clickable: targeting, lead generation,
scoring, lists, imports, campaigns, message review, sending, replies, analytics, billing, and the
internal admin console.

No build step. No dependencies. No server. No account. Open `index.html` and it runs.

**Nothing here sends real email or calls a real data provider.** Every record is generated
locally from a fixed seed, so the demo looks identical on every machine and every reload.

---

## Putting it online

### Option A — GitHub Pages (free)

1. Create a new repository on GitHub. Name it `saigent-demo`. Make it **Public** —
   Pages on a private repo needs a paid plan.
2. On the empty repo page, click **uploading an existing file**.
3. Drag in **the contents of this folder** — `index.html`, the `css` folder, the `js` folder,
   `.nojekyll`, and this README. Drag the files and folders themselves, not the enclosing folder.
4. Click **Commit changes**.
5. Go to **Settings → Pages**. Under *Build and deployment → Source*, choose **Deploy from a branch**.
   Set the branch to `main` and the folder to `/ (root)`. Click **Save**.
6. Wait about a minute and reload that settings page. The live URL appears at the top:
   `https://<your-username>.github.io/saigent-demo/`

To update later, upload the changed files to the repo and commit. Pages redeploys within a minute or two.

> The `.nojekyll` file matters. Without it GitHub runs the files through Jekyll, which ignores some
> folders. Keep it in the repo even though it is empty.

### Option B — Netlify Drop (free, no account needed to try)

1. Go to `app.netlify.com/drop`.
2. Drag this whole folder onto the page.
3. You get a live URL in a few seconds. Sign in afterwards if you want to keep it or rename it.

### Option C — just open it

Double-click `index.html`. It works from the file system — no server required. This is the fastest
way to check something before you publish it.

---

## What to click first

A five-minute path through the product:

1. **Targeting → New profile.** Try *Describe it to AI* and type something like
   *"pharma companies in Germany and Switzerland, 200 to 1000 staff, regulatory and localization leads"*.
   Save it, and watch the estimated match size appear.
2. **Find leads.** Pick that profile, set a ceiling, run it. The four stages advance in sequence and
   rows fill in as scoring batches land. Click any row to open the scoring breakdown — the score is
   computed live by the real rubric, not read from a fixture.
3. **Save the high-fit leads to a list.** Open the list and look at the health panel.
4. **Campaigns → New campaign.** Pick the list, generate messages, then read a few. Every email is
   built from that lead's own fit reason. Try to launch before approving — it refuses, by design.
5. **Inbox.** Replies are classified by intent. Mark one as a meeting and watch the lead exit outbound.
6. **Sending.** Capacity and deliverability, with no sending tool named anywhere.
7. **Admin console.** The internal side: mailbox pools, provider quotas, routing rules, the prompt
   registry, and the taxonomy review queue.

---

## What is real and what is simulated

| Real | Simulated |
|---|---|
| The fit scoring rubric — normalisation, weighted criteria, modifiers, confidence, banding | Model adjudication (deterministic stand-in for the LLM pass) |
| Credit holding, settlement and release against a double-entry ledger | Data provider lookups (Apollo, Adapt.io, Hunter) |
| The review gate, state machines, and every launch-blocking condition | Email sending, mailbox warm-up, deliverability events |
| Analytics computed from an event stream | Inbound replies and their arrival times |
| CSV import parsing, column mapping and completeness tiering | CRM sync, Slack, calendar |

---

## Structure

```
index.html            page shell — the only DOM the app needs
css/app.css           all styling
js/fixtures.js        seeded dataset (deterministic PRNG)
js/scoring.js         fit scoring subsystem — spec section 10, running for real
js/mock-api.js        simulated backend; method shapes mirror spec section 21
js/ui.js              shared render helpers
js/views-core.js      dashboard, targeting, lead generation
js/views-outreach.js  lists, imports, campaigns, review gate, inbox
js/views-ops.js       reports, sending, settings, admin console
js/app.js             router and navigation
```

`mock-api.js` is the seam. Every method takes and returns the same shapes the real endpoints will
use, so replacing that one file with a `fetch` wrapper turns this demo into the production frontend
without touching a view.

---

## Notes

- State lives in memory only. A reload resets everything to the seeded dataset — useful for demos,
  since the second walkthrough looks exactly like the first.
- The interface never names a sending provider. That is a product rule, not an oversight: the
  operator is chosen by Saigent in the background and the customer gets a complete campaign and
  sequencer experience without configuring one.
- Fonts load from Google Fonts. Offline, the app falls back to system fonts and still works.
