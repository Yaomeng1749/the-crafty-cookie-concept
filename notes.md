# The Crafty Cookie — independent website concept

**Unofficial design concept. Not affiliated with The Crafty Cookie.**
Demo site, built 30 December 2026. Pages: `index.html`, `menu.html`, `gallery.html`. Meta `robots: noindex,nofollow`. No analytics, no cookies, no forms, no checkout, no data collection.

## What the site is

A shopfront for The Crafty Cookie — a home bakery in Mount Nebo, West Virginia — that keeps **Bakesy** as the place where orders actually happen:

- **Order request** buttons → https://bakesy.shop/order-request/new/81d20fed-ff60-4a15-919b-476c94c9cbfc (the storefront's own order request form)
- **Availability** buttons → https://bakesy.shop/b/the-crafty-cookie (the target of the storefront's Availability button)
- Category names and prices come from the Bakesy menu; reviews, About copy and the pricing/policy text come from the same public storefront.
- All external links point at the bakery's own Bakesy pages or the social profiles its storefront links to. No cart, no payment or admin built.

## Sources (all public, read 30 Dec 2026 through the storefront's JavaScript UI)

| What | Where |
|---|---|
| Storefront (menu, About, Capabilities & Pricing, Policies, contact link, social links) | https://bakesy.shop/b/the-crafty-cookie |
| Cakes | https://bakesy.shop/b/the-crafty-cookie/category/cakes |
| Cupcakes | https://bakesy.shop/b/the-crafty-cookie/category/cupcakes |
| Cake Pops | https://bakesy.shop/b/the-crafty-cookie/category/cake-pops |
| Cookies | https://bakesy.shop/b/the-crafty-cookie/category/cookies |
| Gluten Free | https://bakesy.shop/b/the-crafty-cookie/category/gluten-free |
| Party Items | https://bakesy.shop/b/the-crafty-cookie/category/party-items |
| Offerings | https://bakesy.shop/b/the-crafty-cookie/category/offerings |
| Fall Collection | https://bakesy.shop/b/the-crafty-cookie/category/fall-collection |
| Holiday Rolls | https://bakesy.shop/b/the-crafty-cookie/category/holliday-rolls |
| Reviews (245 ratings) | https://bakesy.shop/b/the-crafty-cookie/reviews |
| Gallery | https://bakesy.shop/b/the-crafty-cookie/gallery |
| FAQ page (exists, no Q&A text loaded) | https://bakesy.shop/b/the-crafty-cookie/faqs |
| Order request form | https://bakesy.shop/order-request/new/81d20fed-ff60-4a15-919b-476c94c9cbfc |

Social profiles linked from the storefront: Instagram `thecraftycokie72`, Facebook `thecraftycookie72`, TikTok `@the_crafty_cookie`. Contact button on the storefront is an SMS link to +1 304 619 5070.

The storefront is a JavaScript app with an invisible Cloudflare Turnstile check. It opened normally in a regular browser and no check was bypassed.

## Main design decisions — and why they fit this bakery

- **Palette taken from the watercolour logo** (dusty rose, butter yellow, cream, a little sage). The 400×400 logo is on the site; the rose/butter/paper tones carried through the CSS are sampled from it rather than a generic bakery palette.
- **Hand-made feel over template polish.** The site uses paper cards, "taped" photos, a script face for notes (Caveat), a serif for headings (Fraunces) and a quiet Sans for text. It avoids full-bleed stock photos, gradient hero type and a SaaS-style navbar.
- **The storefront notice is the first thing on every page** ("Decorated sugar cookies are no longer being taken — printed ones only"). A shopfront that hid this would mislead customers.
- **Mimi's own words.** The About section quotes the storefront bio verbatim; reviews are real, named, "Verified Order" quotes from the 245-rating page; the sales copy sticks to facts already published (Friday pickup, no delivery, $40 minimum, 50% deposit, 2-week rush rule).
- **The menu is the real menu.** 49 items across 9 categories with the storefront's exact names and prices, including "Starting at" where the storefront says that. The item pages on Bakesy do not have distinct URLs (the "View Details" panel has name and price only), so the site can only point at the one shared order-request form.
- **One clear path to order.** Every primary CTA is the Bakesy order request; availability is one tap away. A small fixed bar on phones keeps those two buttons reachable.
- **Photo handling for the demo.** 44 gallery photos (the logo is #12 in the asset numbering; gallery skips it) were downloaded from the public Bakesy CDN and re-encoded to JPEG for the demo's local folder.
- **Accessibility and phones.** Skip-free semantic sections, visible focus by browser default, `aria-label`s on the gallery buttons, `<details>` FAQ, 44 px-plus tap targets, a reduced-motion path, and a real mobile layout (nav becomes a stacked menu, cards collapse to one/two columns).

## Assets that need permission before commercial publication

- The **logo** (asset `assets/img/12.jpg`) — The Crafty Cookie's property.
- The **44 product/gallery photos** (`assets/img/*.jpg`, all except 12) — The Crafty Cookie's photos, downloaded from the public Bakesy gallery.
- **Review text, reviewer names and titles** — publicly posted on Bakesy; quotes kept verbatim, including original spelling. Confirm with the bakery before commercial re-use.
- The **business name, product names, descriptions and prices** — the bakery's own.
- Fonts: Fraunces, Caveat and Karla are loaded from Google Fonts (open-source OFL); no font files are bundled.

## What could not be verified / left out

- **Product descriptions** — every product's "click for description" / "View Details" panel in the Bakesy app showed only the name, price and an order-request button. There are no product descriptions to quote, so the menu page has none instead of inventing them.
- **No individual product URLs** — Bakesy opens each item in a modal instead of a page; the only order target it exposes is the shared order-request form above. "Direct product links" therefore do not exist to link.
- **FAQ content** — `/faqs` loads but contains no text Q&A in the DOM; the FAQ on this site is built only from statements that *are* published (Capabilities & Pricing, Policies, storefront notice).
- **Street address** — the storefront gives "Mount Nebo, West Virginia" only; no street address was invented.
- **Exact storefront opening hours** — not published; the only timing facts shown are the ones stated (pickup typically Friday, not open Saturday, 2-week standard lead time vs $10 rush fee).
- **Instagram handle** — the storefront links to `instagram.com/thecraftycokie72` (spelled "cokie"); it is linked exactly as published.
- **Whether every menu item is currently orderable** — not stated; the site only transcribes the published menu.

## Page list and files

```
index.html          homepage (hero, categories, favourites, story, reviews, gallery strip, steps, FAQ, contact)
menu.html           all 49 items by category with prices
gallery.html        44 photos with keyboard-friendly lightbox
assets/css/style.css
assets/js/site.js
assets/img/01–45.jpg (12 = logo; gallery uses the other 44)
notes.md            this file
```
