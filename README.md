# Vibrant Decor — Official Website (`vibrantdecor.online`)

A fast, SEO-focused, mobile-first website for **Vibrant Decor** (100% online doorstep curtains & window-blinds studio serving **Malappuram, Kozhikode, and Wayanad, Kerala**), built with **Astro**, **TypeScript**, and **modern CSS** for **Cloudflare Pages**.

## Project Structure

```text
vibrant-decor-site/
├── public/
│   ├── _headers              # Security headers & asset cache rules for Cloudflare Pages
│   ├── _redirects            # 301 redirect from www.vibrantdecor.online -> vibrantdecor.online
│   ├── favicon.svg
│   ├── robots.txt
│   ├── images/posters/       # WebP video poster thumbnails
│   └── videos/               # Faststart-optimized MP4 installation reels
├── src/
│   ├── assets/images/        # Optimized WebP images processed by Astro
│   ├── components/
│   │   ├── BlindSystemIllustration.astro # Architectural SVG diagrams (Roller/Venetian/Pleated)
│   │   ├── EnquiryForm.astro             # Validated WhatsApp enquiry composer + honeypot
│   │   ├── Footer.astro
│   │   ├── Header.astro                  # Sticky header + Products dropdown + mobile menu
│   │   ├── InstagramShowcase.astro
│   │   ├── RegionPageTemplate.astro
│   │   └── WhatsAppFloat.astro           # Floating WhatsApp concierge button
│   ├── data/
│   │   ├── gallery.ts        # Gallery photos & installation videos
│   │   ├── products.ts       # 6 product categories, features, benefits, FAQs & WhatsApp CTAs
│   │   ├── regions.ts        # District guides (Malappuram, Kozhikode, Wayanad)
│   │   └── site.ts           # Brand details, confirmed services, WhatsApp/Instagram & nav
│   ├── layouts/
│   │   └── BaseLayout.astro  # SEO head, Open Graph, JSON-LD, GA4 & Meta Pixel hooks
│   ├── pages/
│   │   ├── index.astro       # Homepage
│   │   ├── products.astro    # Product collections overview
│   │   ├── products/[slug].astro # Individual pages for all 6 product categories
│   │   ├── services.astro    # Confirmed services & workflow
│   │   ├── gallery.astro     # Filterable gallery + accessible lightbox + video reels
│   │   ├── about.astro       # Who We Are, Vision, Mission, Expertise, Values
│   │   ├── contact.astro     # WhatsApp, Instagram, product enquiries, form & FAQs
│   │   ├── malappuram.astro  # Malappuram regional page + FAQPage schema
│   │   ├── kozhikode.astro   # Kozhikode regional page + FAQPage schema
│   │   ├── wayanad.astro     # Wayanad regional page + FAQPage schema
│   │   └── privacy-policy.astro
│   └── styles/
│       └── global.css        # Design tokens, typography & responsive grid system
├── .env.example              # Analytics & site URL placeholders
├── astro.config.mjs          # Static output + @astrojs/sitemap (https://vibrantdecor.online)
└── package.json
```

## Development & Build Commands

```bash
npm install
npm run dev       # Start local dev server at http://localhost:4321
npm run check     # Run Astro & TypeScript diagnostics
npm run build     # Run astro check && astro build into ./dist
npm run preview   # Preview production build locally
```

## Deploying to Cloudflare Pages (via GitHub)

1. Commit and push changes to `https://github.com/decorinfovibrant/vibrant-decor-site` (`main`).
2. In **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git**, select `vibrant-decor-site`:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable:** `NODE_VERSION=20` (or `22` / `24`)
3. Optionally configure `PUBLIC_GA4_ID`, `PUBLIC_META_PIXEL_ID`, and `PUBLIC_SITE_URL=https://vibrantdecor.online`.
4. Custom domain: attach `vibrantdecor.online` and `www.vibrantdecor.online` inside Cloudflare Pages (`public/_redirects` handles the `www` -> apex 301 redirect).
