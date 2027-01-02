This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Hosting

Deploy the `my-app` folder as a Next.js application. Use `npm run build` as the
build command and let the hosting platform handle the generated `.next`
directory; do not configure a static export directory. The app includes API
route handlers, so it requires a Next.js-compatible runtime. The public website
is served directly at `/`; the admin demo is available at `/admin`. No
root-to-admin redirect or rewrite should be configured.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Crisp support chat

Set `NEXT_PUBLIC_CRISP_WEBSITE_ID` in `.env.local` to your Crisp Website ID to
enable the chat widget. The widget is not loaded when the variable is missing.
This ID is public; do not put a private Crisp API token in a `NEXT_PUBLIC_`
variable. Restart the dev server after changing `.env.local`, and set the
variable in the deployment environment for production.

The website embed does not set the bot's AI instructions; configure those in
the Crisp workspace. See [docs/crisp-assistant-setup.md](docs/crisp-assistant-setup.md)
for the supplied customer-service prompt and its operational safeguards.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Trade catalog and RFQ data

Apply `supabase/schema.sql` to the Supabase project to create the catalog,
metrics, certification, and `rfq_leads` tables. The homepage and product
catalogue read active categories from Supabase. Metrics remain available in the
schema but are not currently displayed on the homepage. Certification badges
render only when both `is_verified` and `is_active` are true.

The public RFQ form posts to `/api/rfq-leads`, which writes with the server-only
`SUPABASE_SECRET_KEY` (or legacy `SUPABASE_SERVICE_ROLE_KEY`). Keep this key
out of client code. The existing full quote form continues to write to
`quote_requests`.

The trade inquiry form sends an email notification through Resend and saves
the request to `quote_requests`. Configure `RESEND_API_KEY`,
`TRADE_INQUIRY_TO_EMAIL`, and `TRADE_INQUIRY_FROM_EMAIL` in `.env.local` and in
the deployment environment. Verify the sender domain with Resend before using
it. These are server-only variables; do not prefix them with `NEXT_PUBLIC_`.
The recipient address should be the inbox where trade inquiries should arrive.
Restart the dev server after changing `.env.local`.

The Contact & Business Enquiries form at `/contact` uses the same Resend
settings to email validated buyer, supplier, and business partner enquiries.
These general business enquiries are sent by email and are not currently
stored in Supabase.

## Shipment tracking

The `/support` page uses AfterShip Tracking API version `2026-07` through the
server-only `/api/tracking` route. Set `AFTERSHIP_API_KEY` in `.env.local` and
in the deployment environment; never expose it with a `NEXT_PUBLIC_` prefix.
The key is available from the AfterShip organization API-key settings. A new
tracking lookup is sent to AfterShip only after the visitor accepts the
disclosure in the form. AfterShip may create a tracking record and provider
usage or billing limits depend on your AfterShip plan. The returned tracking ID
can be refreshed from the result panel; shipment IDs are not stored in this
application.

The public tracking endpoint can consume your provider quota. Apply platform
or edge-level rate limiting and review the AfterShip account's usage limits
before enabling the API key in production. Without the key, the form reports
that live tracking is not configured rather than displaying sample statuses.

The `/admin` route currently provides an in-memory demo dashboard. It does not
authenticate users or persist changes to Supabase, and it is not a management
UI for the new tables. Supabase RLS allows public users to read active catalog
data but prevents them from managing categories, metrics, certifications, or
RFQ lead statuses. Connect an authenticated admin before enabling writes to
those tables.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
