# Q2 Technologies React + Vite

The site runs as a React application with Vite. Each retained page is a JSX
component in `src/legacy/`; page-specific titles, stylesheets, and legacy
interaction scripts are exported alongside the component. Pages use clean URLs
such as `/about`, `/services`, and `/contact`. Service and project detail pages
use `/service-details?service=...` and `/project-details?project=...`. Legacy
`/page-*.html` paths are normalized to their clean equivalents, and unknown
paths display the 404 page.
Internal links navigate without a full document reload while keeping the URL
and browser history in sync.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with
`npm run preview`.

## Cloudflare Worker and contact form

`wrangler.jsonc` configures the Worker to serve the Vite `dist/` assets and
route `/api/*` requests through `src/worker.js`. The homepage and Contact page
submit to `/api/contact`, which sends messages using Resend.

Because this Worker uses static assets, its non-secret variables are
configuration-managed rather than editable in the dashboard. Edit
`RESEND_FROM_EMAIL` and `CONTACT_TO_EMAIL` under `vars` in `wrangler.jsonc`.
`keep_vars` preserves dashboard-configured variables when Wrangler deploys.
The current `onboarding@resend.dev` sender is for testing only; Resend only
delivers those test emails to the email address on your Resend account. For
public contact-form delivery, use a sender address on a domain verified in
Resend. While using the onboarding sender, `CONTACT_TO_EMAIL` must match your
Resend account email.

The Resend API key must be stored as a Worker secret, not in `vars`, frontend
code, or a `VITE_*` variable. The key shared in chat should be revoked and
replaced before production use. Before deploying, change the Wrangler `name`
to the exact name of the existing Cloudflare Worker if it is not `webnex`,
then build and deploy:

```sh
npm run build
npx wrangler deploy
npx wrangler secret put RESEND_API_KEY
```

Wrangler secrets are encrypted and are not removed by normal deployments.
If the key is missing, run `npx wrangler secret put RESEND_API_KEY`; do not
add it as a plain-text `vars` entry.

For local testing, create an ignored `.dev.vars` file containing the
`RESEND_API_KEY`, then run:

```sh
npm run build
npx wrangler dev
```
