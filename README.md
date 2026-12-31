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
- **Menu:** `mainNav` in `lib/site.ts`.
- **Photos and logos:** `public/images`

CPD courses, Privacy and Terms still link to the existing WordPress site. Rebuild those
pages here **before** moving the bipeducation.com domain, or the links will stop working. The old
`/education/`, `/enroll-now/`, `/entry-requirements-and-fees/`, `/financial-decision-making/`,
`/organisational-effectiveness/` and `/books-executive-consultancy/` addresses need redirects.

The enquiry form opens WhatsApp or email with the message filled in. It does not send or store anything itself.

## Arabic section for Saudi Arabia

- `/ar/` has five pages of its own in `app/ar`. They are not translations of the English pages. Courses are taught in English.
- **Shared wording, menu, Saudi rules and their official sources:** `lib/ar.ts`. Check the sources again before changing the rules.
- Programme facts repeat `lib/programmes/dba.ts`. Change both together.

## Online courses and student area

Everything is managed in the browser at `/admin/`: courses, lessons, handouts, quizzes, students. Students
use `/my-account/`. It needs a real server and a MySQL 8 database. Without `DATABASE_URL` the website still
works: the course pages show the course in `lib/courses`, and the login page says it isn't open yet.

Set these on the hosting, never in this public repository:

| Setting | What it is |
|---|---|
| `DATABASE_URL` | `mysql://user:password@host:3306/name`. Tables are created on first start. For a database that requires encryption, add `?ssl={"rejectUnauthorized":true}` |
| `SITE_URL` | The public address, used in emails and payments. Default `https://bipeducation.com` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Create the first administrator (12 characters or more). Remove the password afterwards |
| `SMTP_URL`, `MAIL_FROM` | The mailbox that sends password links, such as `smtps://user:password@host:465` |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Switch on card payments. In Stripe, send `checkout.session.completed` and `checkout.session.async_payment_succeeded` to `https://<site>/api/stripe/`, with the final slash |

- **Videos** are YouTube or Vimeo links. An unlisted YouTube link can be shared by anyone who has it. Vimeo can limit a video to this website.
- **Handouts** are stored in the database and only sent to enrolled students. Never put course files in `public/`.
- **Refunds** are made in Stripe. Then remove the student from the course in `/admin/students/`.
- **Code:** `lib/lms` (database, logins, payments), `components/lms`, `app/lms.css`. To change the tables, add a new entry at the end of `lib/lms/schema.ts`.
- Pages ending in `.lms.tsx` exist only on a real server. The GitHub Pages draft uses `.draft.tsx` instead.
- `npm test` checks the small rules, such as quiz marking and video links.

## Draft on GitHub Pages

Every change to `main` is published to https://bipeducation.github.io/bipeducation/ by
`.github/workflows/pages.yml`. That copy tells search engines not to list it. The normal
build does not, so nothing needs changing at launch.

## Hosting

Made for GoDaddy Node.js Hosting (a separate product from Managed WordPress): connect this
repository, add its MySQL database, build with `npm run build`, start with `npm start`. The server uses the `PORT` variable.
