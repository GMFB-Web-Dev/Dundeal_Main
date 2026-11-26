# Dundeal Building deployment

Run Node.js 24 and npm from the project directory.

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm run start
```

Use `npm run dev` for interactive development. The five pages use the approved local content in `lib/content`. Content changes follow the frontend release workflow.

## Vercel setup

1. Import this repository as a **Next.js** project with the repository root as the root directory. Select **24.x** as the Node.js version. Use the standard npm install and build settings.
2. Add `www.dundealbuildingltd.co.nz` as the primary production domain. Redirect `dundealbuildingltd.co.nz` to the www domain. Use the DNS records Vercel provides for this project.
3. In **Settings → Environment Variables**, enable access to system environment variables. The production build uses `VERCEL_ENV=production` to enable crawling and indexing. Previews and local builds send `noindex, nofollow` in the page metadata and `X-Robots-Tag`.
4. Set the following variables at the appropriate scope. Deploy again after any change in Vercel. Use an ignored `.env.local` for local configuration and restart the development server after changing it.

| Name | Example | Purpose | Scope | Classification | Apply changes |
| --- | --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://www.dundealbuildingltd.co.nz` | Canonical origin, metadata images and hosted email logo | Production, Preview, Development | Public | Rebuild or local restart |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Existing widget’s public site key | Renders the security challenge | Each environment that accepts enquiries | Public | Rebuild or local restart |
| `TURNSTILE_SECRET` | Secret for the same widget | Cloudflare Siteverify authentication | Each environment that accepts enquiries | Secret | Redeploy or local restart |
| `TURNSTILE_HOSTNAMES` | `www.dundealbuildingltd.co.nz` | Exact frontend hostnames allowed by the handler | Separate values per environment | Server configuration | Redeploy or local restart |
| `RESEND_API_KEY` | Value of the **Dundeal Building** sending key | Authorises Resend email requests | Each environment that accepts enquiries | Secret | Redeploy or local restart |
| `CONTACT_EMAIL` | `dundealbuilding@gmail.com` | Fixed recipient for website enquiries, as specified in the source form | Production and an approved test inbox for Preview | Server configuration | Redeploy or local restart |

The verified sender is `Dundeal Building <forms@weblaunch.co.nz>` in `lib/contact/config.ts`. The sender domain must be verified in the same Resend account as the **Dundeal Building** API key. The visitor address is used as `Reply-To`.

In Cloudflare, authorise the exact production hostname on the existing widget. For Preview use an authorised, stable preview hostname and set that same hostname in the Preview value of `TURNSTILE_HOSTNAMES`. Enable a local hostname only in a designated development configuration when using a widget that authorises that hostname. Production values exclude localhost, loopback, schemes, ports, paths and wildcards.

## Enquiry checks

- Open `/contact-us#enquiry` and `/#enquiry`. With incomplete configuration, the forms show a phone/email fallback and disable submission.
- On a configured environment, submit a synthetic enquiry using a real verification token. Confirm the form reports success, clears the fields, and resets the widget. In Resend, confirm the request was accepted, then separately confirm the message arrived at the intended inbox.
- Check the received message on mobile and desktop with images enabled. Check the absolute PNG logo at `/brand/dundeal-logo.png`, the subject, the supplied details, `Reply-To` and the plain-text alternative.
- Repeat the same request once with its already-redeemed Turnstile token in the same authorised environment. The site should return `403` and send no second email. With a fresh verification, check that missing fields or an invalid service preserve the form inputs and a new security check is required before retrying.
- The rate limiter allows eight attempts per visitor IP in a ten-minute window for each server instance. Requests with no trusted Vercel visitor IP share a single bucket on that instance. This in-memory limiter is per-instance, so the limit applies independently to each Vercel instance.

## Search and release checks

- Confirm the homepage and local favicon respond with `200` and the favicon is served as `image/png`.
- Confirm the canonical metadata, Open Graph image and locale on every page. Check production structured data with a structured data validator.
- Confirm production robots lists the sitemap and the sitemap contains all five canonical URLs. Submit [the sitemap](https://www.dundealbuildingltd.co.nz/sitemap.xml) in Search Console after launch.
- Confirm the preview response has `X-Robots-Tag: noindex, nofollow` and robots blocks crawling.
- Review the homepage, About, Services, New Builds and Contact at 1440px and on a phone. Test direct links to the Renovations and Outdoor Living sections and both contact form anchors.

[Next.js metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) · [Turnstile verification](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [Resend send-email API](https://resend.com/docs/api-reference/emails/send-email) · [Google favicon requirements](https://developers.google.com/search/docs/appearance/favicon-in-search)
