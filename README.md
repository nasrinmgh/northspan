# Northspan Commercial

Offline multi-page USA fiction commercial general contractor site for the SonoJS `/websites` catalog.

**Fiction Denver firm.** Bid intake, RFI desk, site walks, safety theater, and portal are local browser demos only. Not construction or safety advice. No live payments.

## Quick start

```bash
npx serve .
```

Open the URL shown in the terminal (typically `http://localhost:3000`).

## Brand

| Field | Value |
|-------|-------|
| Firm | Northspan Commercial (short: NORTHSPAN) |
| Tagline | Exceptional commercial projects. Systems that hold. |
| Est. | 2006 |
| Principals | Dana Reyes (Principal) · Jordan Blake (Operations) |
| Address | 1840 Blake Street, Suite 400, Denver, CO 80202, USA |
| Phone | (303) 555-0142 (`tel:+13035550142`) |
| Email | demo@northspan.example |
| Hours | Mon-Fri 7:30am-5pm · Bids & site walks by appointment |
| Focus | Commercial GC + light industrial + interiors |
| Promo | SPAN10 (bid intake theater only) |

## Demo login

- Email: `demo@northspan.example`
- Password: `buildtrue`
- Portal: `/pages/portal-login.html` then `/pages/portal.html`

## Promo

Enter **SPAN10** on the Bid Intake Wizard (`/pages/bid.html`) for a theater courtesy note. No live payments.

## localStorage keys (`northspan_*`)

| Key | Purpose |
|-----|---------|
| `northspan_bids` | Bid Intake Wizard submissions |
| `northspan_rfis` | RFI desk tickets |
| `northspan_site_walks` | Site walk requests |
| `northspan_session` | Portal login session |
| `northspan_messages` | Portal + contact messages |
| `northspan_newsletter` | Newsletter signups |
| `northspan_safety_acks` | Toolbox talk acknowledgments |

Reset Demo on the portal clears all `northspan_*` keys.

## Signature tools

1. **Bid Intake Wizard** - type · delivery · SF/timeline · budget/city · scope chips · contact + SPAN10 · printable review
2. **RFI Desk** - subject · discipline · urgency · demo ticket IDs
3. **Site Walk Scheduler** - date window · address · optional local photo note
4. **Safety / ISO theater** - expandable ISO cards + toolbox ack (demo marks only)
5. **Projects Lab** - filterable work + lightbox metrics
6. **Client Portal** - timeline · bids · RFIs · messages · Reset Demo

## How this differs from Arclume and Crestwater

| | Northspan (this pack) | Arclume (prompt6/220) | Crestwater (prompt6/221) |
|--|----------------------|------------------------|---------------------------|
| Vertical | Commercial + light industrial GC | Luxury residential design-build | Specialty aquatic / pool |
| Look | Light concrete + charcoal, precise type | Cream luxury home | Turquoise pool branding |
| Voice | Calm commercial systems | Residential craft / home | Pool / aquatic specialty |
| Tools | Bid · RFI · site walk · ISO · portal | Home consult / estimate theater | Pool-specific intake |

Do not flatten Northspan into luxury home or pool branding.

## Stack

- Static HTML + CSS + vanilla JS
- Local Space Grotesk + Inter (woff2)
- Local GSAP + ScrollTrigger + Lenis
- Zero CDN / zero remote assets
- Sacred home DNA: preloader · mix-blend nav · giant type hero · ISO chips · sticky about · sticky expertise stack · reveal footer

## Pages

- `index.html` - home (locked seed rhythm)
- `pages/about.html` · `services.html` · service detail pages (commercial, interiors, pm, industrial)
- `pages/projects.html` · `project-detail.html`
- `pages/process.html` · `safety.html`
- `pages/bid.html` · `rfi.html` · `site-walk.html`
- `pages/portal-login.html` · `portal.html`
- `pages/faq.html` · `contact.html`
- `pages/privacy.html` · `terms.html` · `404.html`

## Fiction note

Fiction catalog website. Forms and portal are local theater. No live payments. Not construction or safety advice. Quiet disclaimer lives in the footer and legal pages only - no top demo banner.
