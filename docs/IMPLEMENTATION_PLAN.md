# Dundeal Building implementation plan

The [Figma design](https://www.figma.com/design/tQlJzQCwtJAzXhQxRoPU3C/Dundeal-Building?node-id=0-1) and its PDF export supply the page layouts and copy. The original-image ZIP supplies matching artwork alongside Figma asset exports. The local WordPress migration for this business corroborates navigation paths and form context. The project directory started empty, so the official Next.js 16.4.6 TypeScript, App Router and Tailwind starter was scaffolded with npm.

| Route | Figma frame | Sections, in order |
| --- | --- | --- |
| / | 3:631 · 1440 × 5685 | Hero and proof strip, company introduction, three service cards, values, project gallery, contact details, two-column enquiry form and map |
| /about-us | 23:427 · 1440 × 4144 | Hero and proof strip, company story, team introduction and photograph, mission, values, LBP credential, contact details |
| /services | 26:807 · 1440 × 5191 | Hero and proof strip, new builds introduction, renovations and gallery, outdoor living and gallery, LBP credential, contact details |
| /new-builds | 26:808 · 1440 × 3671 | Hero and proof strip, plans to handover, complete build service, project gallery, contact details |
| /contact-us | 19:228 · 1440 × 2675 | Short hero, contact details, full-width enquiry form, regional map |

Each route shares the header and footer. New Builds has a dedicated page. Renovations and Outdoor Living link to their full sections at /services#renovations and /services#outdoor-living. Contact links in supporting sections lead to /contact-us#enquiry. The project galleries show the supplied photographs in their designed order. The Home track omits its fourth source tile, a second crop of the first timber entrance photo.

## Components and assets

- The shared page renderer composes Hero, ProofStrip and the content blocks in order. SplitFeature, Values, Gallery, ServiceCards, Team, Mission, Credentials and Contact handle the recurring layouts. The header, footer, buttons, headings and image component are shared primitives.
- Nav uses the desktop disclosure and active/hover styling from developer frame 45:643. Footer links are flat. The same developer frame defines the canonical www domain, brand colours, desktop/mobile type sizes and button states. No Code Connect mappings were returned.
- Frames 149:771, 149:792 and 149:813 show the four-image tracks already present on the Services and New Builds pages. Frame 23:292 is a standalone form composition. Their content is integrated into the five routes above. The design file contains no separate mobile or tablet page frame. The small-screen layout follows the supplied typography sizes, switches to stacked split sections and image-over-text service cards, and keeps gallery controls and navigation operable.
- The asset manifest records source nodes, originals, shipped dimensions, alt text and crop intent. Matching photos come from the supplied ZIP or Figma. The regional map is the supplied Figma image linked to the supplied map destination. The Figma contact board gives conflicting locality labels for the street address. The site and structured data use the supplied Hawke’s Bay service area, with the street locality pending confirmation.

## Publication decisions

- Home frame 3:919 contains only sample reviews and stays hidden. Published testimonials can be added once approved.
- The legacy sample blog post, empty privacy-policy page and HTML sitemap have no approved content or corresponding page designs. The enquiry form requests consent to respond to the enquiry while legal copy is pending. The new-builds paragraph ending in “Code Compliance” has been closed as a sentence using the supplied wording.
- The supplied logo provides the square favicon treatment. The original logo also supplies the email-safe PNG.
- The approved content lives in typed local modules. Payload was excluded after the client confirmed it is outside this project’s scope. Enquiry delivery uses the confirmed Resend sender forms@weblaunch.co.nz and requires the recipient and existing Turnstile widget configuration. See the deployment guide for setup.

## Local verification

- Compared full-page browser captures for all five routes at the 1440px design width against the Figma PDF export. Also checked 320, 360, 390, 768, 960, 1024 and 1920px. All 40 route and viewport combinations loaded their images and fit without horizontal overflow.
- Checked keyboard and pointer navigation, mobile menu focus restoration, section-link scrolling, gallery buttons, pagination and touch swipe. Automated WCAG A/AA scans reported zero violations on all five routes.
- ESLint, TypeScript, ten automated tests and the optimized build passed. Local production and preview builds confirmed canonical metadata, social assets, robots directives, sitemap and favicon responses.
- The contact handler rejected invalid and unverified requests. Simulated providers exercised the successful send path, token reuse rejection and branded payload. Browser tests covered token expiry, pending state, input preservation and reset. Live Turnstile redemption, Resend delivery and the received email in inbox clients require the Vercel configuration described in the deployment guide.
