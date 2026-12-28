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

## Contact form setup

The homepage and Contact page send submissions to the Cloudflare Pages
Function at `/api/contact`. Configure these variables in Cloudflare Pages for
both production and preview deployments:

- `RESEND_API_KEY` — add this as a secret.
- `RESEND_FROM_EMAIL` — an email address on a domain verified in Resend.

Submissions are delivered to `work.q2tecnologies@gmail.com`. Never expose the
Resend key in frontend code or a `VITE_*` variable. The key shared in chat
should be revoked and replaced before production use.

For local Pages Functions testing, create an ignored `.dev.vars` file with
those two variables, then run:

```sh
npm run build
npx wrangler pages dev dist
```
