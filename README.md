# BIPE website

Next.js homepage for bipeducation.com.

```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

- **Wording, links and contact details:** `lib/site.ts`. Longer text is in `app/page.tsx`.
- **Colours and layout:** `app/globals.css`
- **Photos and logos:** `public/images`

Links to inner pages currently point to the existing WordPress site. Rebuild those pages here
**before** moving the bipeducation.com domain, or the links will stop working.

The enquiry form opens WhatsApp or email with the message filled in. It does not send or store anything itself.

## Draft on GitHub Pages

Every change to `main` is published to https://bipeducation.github.io/bipeducation/ by
`.github/workflows/pages.yml`. That copy tells search engines not to list it. The normal
build does not, so nothing needs changing at launch.

## Hosting

Made for GoDaddy Node.js Hosting (a separate product from Managed WordPress): connect this
repository, build with `npm run build`, start with `npm start`. The server uses the `PORT` variable.
