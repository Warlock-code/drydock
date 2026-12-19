# Drydock

Drydock builds AI automations and integrations for Shopify businesses and boutique agencies. Its offers include dispute dossiers, inventory and support workflows, and agency lead and proposal systems. DisputeShield and LeadRun are examples of work already built.

## Run locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and replace its placeholders with the server-side Supabase URL, service-role key, admin password, site URL, and Paystack configuration. Set the real `DRYDOCK_ADMIN_PASSWORD` only in untracked `.env.local` and your deployment environment settings—never in `.env.example`. Keep all Paystack and Supabase secrets private; never rename them with a `NEXT_PUBLIC_` prefix or commit real credentials.

## Project inquiries

Visitors can send a project inquiry at `/contact`; `/problem-requests` remains available as a compatibility route. Submissions are validated by `/api/problem-requests` and inserted into the `public.problem_requests` Supabase table. Apply [`supabase/migrations/20261202140000_problem_requests.sql`](./supabase/migrations/20261202140000_problem_requests.sql) to the Supabase project before enabling submissions. The private request inbox is at `/admin/requests`.

The database insert uses the service-role key on the server only. If Supabase is not configured or rejects an insert, the form reports that it could not save the request instead of showing a false success.

## DisputeShield Paystack subscriptions

Apply [`supabase/migrations/20261202140000_problem_requests.sql`](./supabase/migrations/20261202140000_problem_requests.sql), [`supabase/migrations/20261202150000_disputeshield_launch.sql`](./supabase/migrations/20261202150000_disputeshield_launch.sql), [`supabase/migrations/20261202154500_paystack_subscriptions.sql`](./supabase/migrations/20261202154500_paystack_subscriptions.sql), and [`supabase/migrations/20261202160000_admin_dashboard.sql`](./supabase/migrations/20261202160000_admin_dashboard.sql), in that order. The DisputeShield migration creates the access-key tables and activation function; the Paystack migration adds orders, subscription linkage, idempotent renewals, founder reservations, and private payment records. The admin migration grants the server permission to update request statuses.

The private mobile-friendly dashboard is at `/admin/requests`. It lists paginated problem requests, Paystack orders and payment events, access keys, and legacy payment reports. Admins can update request statuses, copy/revoke keys, and issue a legacy key after independently verifying payment. Revoking a Paystack key attempts to stop its renewal first. The dashboard deliberately exposes only allowlisted application records, not a generic SQL console or private Paystack email tokens. Admin sessions are signed, HTTP-only cookies that expire after eight hours.

In Paystack, create three GHS plans and configure the exact amounts and intervals below. Set each returned plan code in the matching server-only environment variable:

| Plan | Amount | Interval | Environment variable |
| --- | ---: | --- | --- |
| Founder | GHS 4,800 | Biannually | `PAYSTACK_PLAN_FOUNDER_CODE` |
| Standard | GHS 5,900 | Biannually | `PAYSTACK_PLAN_STANDARD_CODE` |
| Monthly | GHS 1,200 | Monthly | `PAYSTACK_PLAN_MONTHLY_CODE` |

Configure `PAYSTACK_SECRET_KEY`, the webhook signing secret as `PAYSTACK_WEBHOOK_SECRET`, and `SITE_URL`. Generate separate test and live webhook signing secrets under Paystack Dashboard > Developers > API configuration, and use the secret matching the active mode. Set the Paystack webhook URL to `https://<your-site>/api/paystack/webhook` and enable `charge.success`, `subscription.create`, `invoice.payment_failed`, `subscription.not_renew`, and `subscription.disable` events. The checkout verifies each configured Paystack plan's amount, GHS currency, and interval before creating a payment link. Enable international card payments in the Paystack dashboard if you want eligible international cardholders to pay; Paystack charges in GHS and the customer's bank handles conversion.

The founder tier is limited to ten paid subscriptions across renewals and cancellations, with short-lived checkout reservations included in availability. Buyers are redirected to Paystack; access is granted only after server-side transaction verification or a valid signed webhook. Successful renewals extend the existing access key idempotently. Buyers can cancel future renewals from the DisputeShield page after activating their key; access remains until the current paid-through date.

The access key is displayed after verified checkout and saved in that browser. The app does not send keys by email. The authenticated `/admin/requests` page can help recover a key from the order record. Use Paystack test keys and test plans first; switch to live credentials only after successful end-to-end testing.

Custom PDF generation requires an active key checked by the server on every request. The public sample PDF uses synthetic data. Generator fields are sent to the server to build a PDF but are not stored in the Drydock database. Do not enter full card numbers or CVC values.

## Adding products

The public service tracks and offers are defined in [`lib/automation-offers.ts`](./lib/automation-offers.ts) and displayed on the homepage and `/services` (`/offers` remains available). Agency prices are one-time USD setup fees; first-month API and AI usage is included, with ongoing fees quoted from actual usage. Listed offers target three-day delivery once scope and required access are ready; custom builds may take longer.

DisputeShield product routing and pricing remain separate. The product page is at `/tools/disputeshield`; keep its checkout, access-key, and disclosure flows in sync when changing that product.

## Checks

```bash
npm run lint
npm run build
```
