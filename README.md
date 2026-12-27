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
