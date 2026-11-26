# Dundeal Building

Responsive Next.js and Tailwind website for Dundeal Building in Hawke’s Bay.

```sh
npm ci
npm run dev
```

Open [the local site](http://localhost:3000). The pages and image assets run locally with no service credentials. Set the variables from `.env.example` in Vercel or an ignored `.env.local` to enable protected email delivery.

- `app/` contains the route entry points, SEO endpoints and contact submission handler.
- `components/` contains shared site layout, sections, controls and forms.
- `lib/content/` contains the typed approved content and page order.
- `public/` contains permanent brand, project photo and icon assets.

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` before release.

[Implementation and design notes](docs/IMPLEMENTATION_PLAN.md) · [Asset manifest](docs/ASSET_MANIFEST.json) · [Deployment and enquiry testing](docs/DEPLOYMENT.md)
