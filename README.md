# BIPE website

Next.js website for bipeducation.com.

```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

- **Shared wording, menus and contact details:** `lib/site.ts`
- **Homepage circles:** `components/PathwayMap.tsx`
- **Page text:** `app/<page>/page.tsx`. Page addresses match the WordPress site.
- **Brand colours, fonts, spacing, borders and shadows:** the variables at the top of `app/globals.css`
- **Programme pages:** add a file in `lib/programmes` and pass it to `components/ProgrammePage.tsx`. `dba.ts` is the example.
- **Menu:** `mainNav` in `lib/site.ts`. Links that start with `/#` open a homepage section until that page is built.
- **Photos and logos:** `public/images`

CPD courses, My account, Privacy and Terms still link to the existing WordPress site. Rebuild those
pages here **before** moving the bipeducation.com domain, or the links will stop working. The old
`/education/`, `/enroll-now/`, `/entry-requirements-and-fees/`, `/financial-decision-making/`,
`/organisational-effectiveness/` and `/books-executive-consultancy/` addresses need redirects.

The enquiry form opens WhatsApp or email with the message filled in. It does not send or store anything itself.

## Draft on GitHub Pages

Every change to `main` is published to https://bipeducation.github.io/bipeducation/ by
`.github/workflows/pages.yml`. That copy tells search engines not to list it. The normal
build does not, so nothing needs changing at launch.

## Hosting

Made for GoDaddy Node.js Hosting (a separate product from Managed WordPress): connect this
repository, build with `npm run build`, start with `npm start`. The server uses the `PORT` variable.
