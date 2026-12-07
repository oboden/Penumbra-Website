# Penumbra website

Marketing site for Penumbra, a design and project execution company based in Nigeria.

- **Site:** [Astro](https://astro.build) 5, static output, in `src/`.
- **Content editor:** Sanity Studio in `studio/` (projects, journal, testimonials, team).
- **Hosting:** Cloudflare Pages, with Pages Functions in `functions/` for the enquiry form and the Penumbra Living waitlist.

The structure follows the Content & Direction doc (Nov 2026), the layouts follow the Figma WebsiteDesign page, and the colours, logo and type follow the Penumbra Visual Identity Manual.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

Until a Sanity project ID is set, pages use the placeholder content in `src/data/`.

## Pages

Home · About · Services · Projects (index + case study template) · Our Approach · Journal · Penumbra Living (coming soon) · Start a Project (enquiry form) · Privacy · Terms · Cookies · 404

## Where things live

| What | Where |
|---|---|
| Colours, type scale, spacing | `src/styles/tokens.css` |
| Fonts (Konstanz) and base styles | `public/fonts/`, `src/styles/global.css` |
| Logo, pattern, favicons | `public/brand/`, `public/` |
| Contact details, menu | `src/data/site.ts` (values marked PLACEHOLDER are dummies) |
| Placeholder projects | `src/data/projects.ts` |
| Sanity client | `src/lib/content.ts` |

## Deploy on Cloudflare Pages

Connect this repo in Cloudflare > Workers & Pages > Create > Pages > Connect to Git.

- Framework preset: **Astro**
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `NODE_VERSION` = `20`

Then add these in Pages > Settings > Variables and secrets. Never commit them.

| Name | Used for |
|---|---|
| `PUBLIC_SANITY_PROJECT_ID` | Content from Sanity (dataset `production`) |
| `PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Spam protection on the form |
| `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` | Emailing enquiries |
| `SHEETS_WEBHOOK_URL` | Optional: copy enquiries to a Google Sheet (see `functions/sheets-apps-script.gs.txt`) |

Bind an R2 bucket as `UPLOADS` for drawings and photos attached to enquiries.

## Sanity Studio

```bash
cd studio
npm install
SANITY_STUDIO_PROJECT_ID=xxxx npx sanity dev     # local
SANITY_STUDIO_PROJECT_ID=xxxx npx sanity deploy  # hosted at penumbra.sanity.studio
```

## Before launch: replace the placeholders

These are dummy values, all in `src/data/site.ts`. Search the file for `PLACEHOLDER`.

| What | Dummy value now | Needs |
| --- | --- | --- |
| Phone | +234 555 010 0000 | Real number |
| WhatsApp | 2345550100000 | WhatsApp Business number, digits only |
| Email | hello@penumbra.example | Enquiries mailbox (`.example` never delivers) |
| Studio address | 00 Placeholder Street, Lagos | Real address |
| Hours | Mon to Fri, 9am to 6pm | Confirm |
| Years delivering spaces | 10+ | Real figure |
| Projects completed | 100+ | Real figure |
| Cities | 5 | Real figure |

Quick check before going live: `grep -rn PLACEHOLDER src/` should return nothing.

## Still to come

- Penumbra's own project photography (the hero image is a placeholder).
- Konstanz web licence confirmation.
- Domain and Sanity project ID.
