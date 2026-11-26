# MSN Farms — Next.js Pasture Poultry & Eggs

An original, responsive poultry-farm website inspired by the broad visual direction of the supplied reference. This is not the original ThemeForest template and does not include its proprietary source files, logo, or assets.

## Included pages
- Home `/`
- About `/about`
- Products `/products`
- Services `/services`
- Gallery `/gallery`
- Blog `/blog`
- Contact `/contact`

## Requirements
- Node.js 20.9+ (recommended: Node.js 22 LTS)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Production build
```bash
npm run build
npm start
```

## Customize
1. Update the farm name, phone, email and location in `components/Header.tsx`, `components/Footer.tsx`, and `app/contact/page.tsx`.
2. Replace the sample Unsplash image URLs in `app/globals.css` with your own licensed farm photos.
3. Edit product names and descriptions in `app/products/page.tsx`.
4. The contact form currently demonstrates client-side submission only. Connect it to your API route, CRM or email provider before production.
5. Blog cards are sample content. Connect a CMS or add individual article routes for a real blog.

## Notes
- Built with Next.js App Router, TypeScript, React and Lucide icons.
- Styling is centralized in `app/globals.css`.
- All text, branding and code here are original starter content. Use images you own or are licensed to use.
