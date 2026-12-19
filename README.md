# AURA Footwear — Apple-Style Full-Stack Luxury E-Commerce

An industrial-grade, full-stack luxury footwear e-commerce platform inspired by Apple's product storytelling aesthetic — featuring **60 FPS scroll-scrubbed `<canvas>` video showcases**, custom unbranded studio shoe renders, full shopping bag & checkout, user accounts, RBAC admin console, and production SEO.

## Live Demo
- **Website:** https://aura-footwear-production.up.railway.app
- **Sitemap:** https://aura-footwear-production.up.railway.app/sitemap.xml

![AURA Zero One Obsidian Hero](public/media/hero-obsidian/poster.webp)

---

## Features
- **Apple-Style Scroll-Video Storytelling:** Pre-extracted WebP frame sequences (`hero-obsidian`, `edition-pearl`, `story-macro`) drawn onto a HiDPI `<canvas>` synced to scroll progress with MP4 `prefers-reduced-motion` fallback.
- **12 Studio Silhouettes & 5 Collections:** Flagship, Pearl Atelier, Performance, All-Terrain Trail, and Limited Drops.
- **Full Multi-Page Storefront:**
  - `/` — Dual scroll-scrub showcases, performance bento grid, featured drops, editorial splits
  - `/shop` — Live search, category pills, size availability filter, max price slider, sort
  - `/collections/[slug]` — Curated collection landing pages
  - `/products/[slug]` — Gallery + 360° film tab, colorway switcher, UK/IND size selector, size guide modal, wishlist, verified reviews, JSON-LD `Product` schema
  - `/story` — Scroll-scrubbed macro cushioning showcase
  - `/lookbook` — Full-bleed editorial gallery
  - `/search` — Standalone global search + `Cmd/Ctrl + K` command palette
  - `/cart` & `/checkout` — Guest/user cart merge, promo codes (`AURA10`, `WELCOME1500`), transactional stock decrement, server-authoritative pricing
  - `/account` — Profile editor, saved addresses CRUD, 5-step order tracking timeline, wishlist
  - `/admin` — Protected RBAC dashboard (KPIs, order status updates, product create/delete/featured CRUD, promo manager, low-stock restock, concierge messages)
  - `/support` — FAQ accordion & concierge contact form persisted to DB

## Tech Stack
- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lenis Smooth Scroll
- **Database:** Prisma ORM + SQLite (auto-seeded on boot; ready for PostgreSQL)
- **Auth & Security:** `bcryptjs` password hashing, `jose` HTTP-only JWT cookies, Zod validation, server-side pricing transactions

## Demo Credentials
- **Customer:** `alex@aura.store` / `user1234`
- **Admin:** `admin@aura.store` / `admin1234`
- **Promo Codes:** `AURA10` (10% off ₹10,000+) · `WELCOME1500` (₹1,500 off ₹12,000+)

## Local Setup
```bash
git clone <your-repo-url>
cd aura-footwear
cp .env.example .env
npm install
npx prisma db push
npm run db:seed
npm run dev
```

Open `http://localhost:3000`.

## Want a Custom Website Like This?
Email **[jayuu3654@gmail.com](mailto:jayuu3654@gmail.com?subject=Inquiry%3A%20Custom%20Website%20Like%20AURA)**
