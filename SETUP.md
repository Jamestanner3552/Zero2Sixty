# Zero 2 60 Experience site: setup

Static site. No build step. Netlify: import this repo, publish directory `.` (already set in netlify.toml).

## Pages
Home, Services, Fleets, Reviews, Book (quote request), and `owner.html` (owner login + dashboard).

## 1. Quote requests land in your inbox
The Book form is a Netlify Form named `quote`. After the first deploy, open Netlify > Forms > quote > Form notifications and add the client's email. Customers also get a copyable text message as a backup.

## 2. Payments (pick one, edit only `config.js`)
- **Any payment app with a link** (Stripe Payment Link, PayPal.me, Cash App, Venmo, Square): set `mode:'manual'` and paste the link into `linkTemplate`. `{amount}` and `{invoice}` fill in automatically.
- **Stripe, fresh link per invoice**: set `mode:'stripe-api'`, then in Netlify add the environment variable `STRIPE_SECRET_KEY` (use a restricted key with Checkout Sessions write access). The function is `netlify/functions/create-payment-link.js`.

In the dashboard, Payments > Pay link builds a ready-to-text message with the link.

## 3. Owner login (important before real use)
The password gate in `owner.js` (`PW`) only hides the page on the device. The dashboard shows SAMPLE data. Before using it with real customers, add real sign-in (Netlify password protection, Netlify Identity, or Supabase Auth) and a database for requests, clients, jobs and invoices. Remove `owner.html` from the public site until then.

## 4. Swap content
Real logo file, photos, Google profile link, and reviews go in the page files. Review quotes are short Yelp snippets; confirm against the live Yelp page.
