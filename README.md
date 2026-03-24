# Aaminah Tech website

This project is now a Next.js website using the App Router with a static export build for SEO-friendly deployment.

## Stack

- Next.js App Router
- React 19
- Tailwind CSS v4
- Motion for animations

## Development

1. Install dependencies:
   `npm install`
2. Start the local dev server:
   `npm run dev`

## Production build

1. Generate the static site:
   `npm run build`
2. Preview the exported files locally:
   `npm run preview`

The generated static site is written to `out/`.

## SEO setup

- Global metadata lives in `app/layout.tsx`
- Structured data is added in `app/page.tsx`
- When your production domain is known, add `metadataBase` and canonical URLs for even better SEO
