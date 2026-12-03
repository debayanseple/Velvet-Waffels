# Velvet Waffles — Website Plan & Product Requirements Document (PRD)

## 1. Brand Snapshot (Verified Sources)
- **Brand Name:** VELVET WAFFLES
- **Location:** Dabore More, Rupnarayanpur, Asansol, West Bengal 713386 ([Google Maps](https://maps.google.com/maps?cid=12283737996448178402))
- **Phone / WhatsApp:** `+91 82504 45996` ([Google Maps](https://maps.google.com/maps?cid=12283737996448178402))
- **Hours:**
  - Monday – Friday: 6:00 PM – 10:00 PM (Swiggy delivery opens 6:15 PM)
  - Saturday – Sunday: 6:00 PM – 10:30 PM
- **Tagline (from Google Maps):** *"Warm Waffles🧇. Cold Ice Cream🍦. Happy Faces😊. Fresh Desert for Every Sweet Craving"*
- **Ratings:** 4.9★ on [Google Maps](https://maps.google.com/maps?cid=12283737996448178402) (29 reviews) · 4.8★ on [Justdial](https://www.justdial.com/Asansol/Desserts-in-Nakrajuria/nct-10157864) (26 ratings)
- **Cuisine & Positioning:** 100% Vegetarian · Korean & Belgian-style Waffles, Cold Coffee, Milkshakes & Savory Sandwiches · ~₹238 for two ([Swiggy](https://www.swiggy.com/city/asansol/velvet-waffles-rupnarayanpur-rest1464911))
- **Official Links:**
  - [Facebook Page](https://www.facebook.com/share/1DvibfmQcM/?mibextid=wwXIfr)
  - [Swiggy Storefront](https://www.swiggy.com/city/asansol/velvet-waffles-rupnarayanpur-rest1464911)
  - [Google Maps Listing](https://maps.google.com/maps?cid=12283737996448178402)
  - [Existing Scalio Page](https://velvet-waffles.myscalio.com/)

> **Note on Facebook Post Brand Colors & Media:** Automated access to the Facebook share URL is restricted behind a login wall. Before final build, confirm the exact hex codes, logo, and any extra menu items/photos from the Facebook post. A proposed Gen-Z Velvet palette is included below using CSS custom properties so colors can be swapped in seconds.

---

## 2. Product Requirements Document (PRD)

### 2.1 Objective & Vision
Build a fast, **slog-free, Gen-Z-first static website** for **Velvet Waffles** (Dabore More, Rupnarayanpur) that turns local social traffic (Facebook, Instagram, Google Maps) into dine-in visits and Swiggy orders.

### 2.2 Reference Benchmark Analysis (`thebelgianwaffle.co`)
What to borrow from [The Belgian Waffle Co.](https://thebelgianwaffle.co/) and what to adapt:
- **Borrow:** Bold category-first menu browsing (Waffles, Beverages, Bites), playful flavor copy, clear "100% Veg / Freshly Baked" trust badges, direct "Order on Swiggy" CTAs, and community/hangout energy.
- **Drop (Slog-Free Adaptation):** No franchise forms, no multi-city store locators, no corporate boilerplate, and no heavy multi-page bloat. Keep everything on a punchy, scrollable single-page experience with instant visual payoff.

### 2.3 Target Audience & Tone of Voice
- **Primary Audience:** Gen-Z students, young professionals, and evening hangout crowds in Rupnarayanpur, Chittaranjan, and Asansol looking for aesthetic, pocket-friendly evening desserts (6 PM–10:30 PM).
- **Voice:** Warm, playful, hyper-local, and direct. Short punchy lines—zero corporate jargon.

### 2.4 Functional Requirements & Page Architecture

| Section | Purpose | Key Elements |
| :--- | :--- | :--- |
| **1. Sticky Navbar** | Instant navigation & conversion | Brand wordmark, anchor links (`Menu`, `Vibe`, `Visit`), live status pill (`Open 6 PM`), and `Order on Swiggy` CTA button. |
| **2. Hero Section** | First-impression hook | Bold display headline, Google Maps tagline, 4.9★ rating badge, dual CTAs (`See the Menu` + `Order on Swiggy`), and hero waffle visual. |
| **3. Brand Pillars Strip** | Quick trust & differentiation | Marquee or 4-card bento strip: *Baked Fresh Hot*, *100% Veg*, *Aesthetic Evening Spot*, *Pocket-Friendly (₹238 for 2)*. |
| **4. Interactive Menu** | Core product discovery | Category filter pills (`All`, `Waffles`, `Drinks`, `Savory`), veg indicators, customizable tags, and verified INR prices. |
| **5. Vibe Check (Reviews)** | Social proof | Highlighted 4.9★ Google score + curated customer quotes praising freshness, value, and aesthetic ambiance. |
| **6. Visit & Order Hub** | Foot-traffic & direct orders | Dabore More address, Mon–Sun hours, one-tap `Call / WhatsApp` (`+91 82504 45996`), `Get Directions` (Google Maps), and `Order on Swiggy`. |
| **7. Minimal Footer** | Clean wrap-up | Copyright, social links (Facebook, Google Maps, Swiggy), and quick hours reminder. |

### 2.5 Verified Menu Inventory

#### Waffles (8 Verified Items)
1. **Dark Chocolate Waffle** — ₹169 *(Customizable, Veg)*
2. **White Chocolate Waffle** — ₹169 *(Veg)* — Fluffy vanilla waffle drizzled with creamy white chocolate.
3. **Double Chocolate Waffle** — ₹189 *(Customizable, Veg)*
4. **Triple Chocolate Waffle** — ₹199 *(Customizable, Veg)*
5. **Red Velvet Waffle** — ₹199 *(Veg)*
6. **KitKat Waffle** — ₹229 *(Veg · Google Maps Highlight)*
7. **Oreo Waffle** — ₹229 *(Veg)*
8. **Cookie and Cream Waffle** — ₹289 on Swiggy *(₹199 noted on Google Maps)*

#### Drinks (3 Verified Items)
1. **Cold Coffee** — ₹169 *(Veg)*
2. **Strawberry Milkshake** — ₹179 *(Veg)*
3. **Cold Coffee with Ice Cream** — ₹239 *(Veg)*

#### Savory / Sandwich (1 Verified Item)
1. **Russian Sandwich** — ₹229 *(Veg)* — 4 pieces of 3-layer Russian sandwich with creamy veggies and sweet corn.

### 2.6 Design System & Brand Colors
- **Color Tokens (Pending exact Facebook Post Hex Confirmation):**
  - `--bg-cream`: `#FFF7F2` (Warm Whipped Cream background)
  - `--brand-velvet`: `#9B1B30` (Deep Red Velvet primary)
  - `--brand-cocoa`: `#241410` (Dark Belgian Cocoa text & dark cards)
  - `--accent-berry`: `#FF4D6D` (Gen-Z Strawberry/Neon pop for badges & hover states)
  - `--accent-gold`: `#F4A261` (Crispy Waffle Golden highlight)
- **Typography:** Expressive display font (`Bricolage Grotesque` or `Syne`) paired with clean body sans (`Plus Jakarta Sans` or `DM Sans`) via Google Fonts.
- **UI Aesthetic:** Soft-brutalist / modern café aesthetic—rounded `20px–24px` cards, crisp `1.5px` cocoa borders, subtle tilt/lift hover states, zero stock-photo stiffness.

### 2.7 Non-Functional Requirements
- **Zero-Bloat Static Stack:** Pure `HTML5` + `CSS3` + `Vanilla JS` (no React/Webpack overhead).
- **Performance:** < 100 KB initial code payload, instant first paint, lazy-loaded images.
- **Accessibility & Mobile-First:** Designed for 375px–430px mobile viewports first (where Gen-Z Instagram/Facebook traffic lands), scaling cleanly to desktop.

---

## 3. Implementation Plan

### Phase 1: Brand & Asset Confirmation
- Confirm exact brand hex colors, logo file, and any additional menu items or photos from the Velvet Waffles Facebook post.
- Update `:root` CSS variables in `styles.css` to match the confirmed palette.

### Phase 2: Static Site Scaffolding
- Create `index.html` with semantic sections (Navbar, Hero, Pillars, Menu, Vibe Check, Visit Us, Footer) and SEO/OpenGraph meta tags.
- Create `styles.css` with responsive grid/bento layouts, Gen-Z typography scale, and micro-interactions.

### Phase 3: Interactive Menu & Live Hours Logic
- Create `script.js` to power:
  - Category filter tabs (`All`, `Waffles`, `Drinks`, `Savory`).
  - Dynamic "Open Now / Opens at 6 PM" badge based on IST local time (Mon–Fri 6–10 PM, Sat–Sun 6–10:30 PM).
  - Mobile menu drawer & smooth scroll.

### Phase 4: Verification & Deployment
- Test across mobile and desktop viewports in browser (zero console errors, all links verified).
- Deploy as a free static site on **Netlify**, **Vercel**, or **GitHub Pages** and link from the Facebook page & Google Maps profile.
