# Nose Gym — Mock Website

A modern, stylish mock e-commerce site for **Nose Gym** mouth tape and nose strips, rebuilt from scratch as a static site with full feature parity with the original store.

## Pages

| Page | Contents |
|---|---|
| `index.html` | Hero, benefits, product features, 30-night timeline, bundle pricing (B1G1 / B2G2 / B3G3), subscription banner, 99-Night Guarantee, testimonials, FAQ, CTA |
| `mouth-tape.html` | Product page: one-time vs. Autoship pricing, benefit tags, 3-step how-to, 5 verified reviews, product FAQ |
| `nose-strips.html` | Second product with Autoship option and pairing section |
| `science.html` | Research stats and five evidence-backed reasons for nasal breathing |
| `shipping-returns.html` | Shipping table + 99-Night Guarantee return policy |
| `contact.html` | Support channels + contact form (demo) |
| `account.html` | Sign in / create account tabs (demo) |
| `privacy-policy.html`, `terms.html`, `disclaimer.html` | Legal pages |

## Features

- Announcement bar with sale + free-shipping offer
- Sticky glassmorphism header with mobile slide-in nav
- Working cart drawer (localStorage-backed, quantity controls, demo checkout)
- Accessible FAQ accordions (`<details>`), reveal-on-scroll animations, reduced-motion support
- Fully responsive, no build step, no dependencies — pure HTML/CSS/JS

## Run it

Open `index.html` directly, or serve the folder:

```sh
python3 -m http.server 8000
```

*This is a mock/demo site — no real checkout, forms, or data collection.*
