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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Trade catalog and RFQ data

Apply `supabase/schema.sql` to the Supabase project to create the catalog,
metrics, certification, and `rfq_leads` tables. The public landing page reads
active categories and metrics from Supabase; KPI values remain blank until
active metric records are configured. Certification badges render only when
both `is_verified` and `is_active` are true.

The public RFQ form posts to `/api/rfq-leads`, which writes with the server-only
`SUPABASE_SECRET_KEY` (or legacy `SUPABASE_SERVICE_ROLE_KEY`). Keep this key
out of client code. The existing full quote form continues to write to
`quote_requests`.

This repository does not include an admin UI. An existing authenticated admin
portal connected to the same Supabase project can manage the new tables through
RLS policies when the user's trusted `app_metadata.role` claim is `admin`.
Public users can read active catalog data but cannot manage categories,
metrics, certifications, or RFQ lead statuses.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
