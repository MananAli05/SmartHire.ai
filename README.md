<div align="center">
<img width="1200" height="475" alt="NearMart banner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# NearMart

Premium hyperlocal marketplace landing page built with React, Vite, Tailwind CSS, and Motion.

## What’s inside

- A polished one-page storefront experience with hero, categories, featured shops, featured products, testimonials, and CTA sections.
- Scroll-based reveal animations powered by `motion`.
- Tailwind v4 design tokens and custom utility classes for the NearMart visual system.
- Responsive layout tuned for desktop and mobile.

## Preview

<div align="center">
<img width="1100" alt="Hero section preview" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj7QRiFuu_AAtU4QwQ1qlQBZwnmIbgubHHxVlAQx-3FMX231DDWPnweOkSZd-7V7eZCu4_9ZwHZ2LDPQIHOH4e4RvaXpsu7JAZFApeMnyuYoG6oFwNHkZvlU2f6caUam13b7Zk-8E3PXPGExxIs4f5D0SESgb-Xi8rjChsAByQlm36X1VVyHdr8dU3lQwNoLKZ0DS0MfXWvwfsXFsdxpMCaE5uAWM7wfkump_6SW_ffQ0HZWCTROpDuw" />
<img width="1100" alt="Community and about section preview" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwWHYds0QxO7GOyJbLn7ssJ_pOE6IwVgd3qCTgpU4pK1L2s2UJtEybmNCiwca-TkG2oZC3UAW40i4LzFtJpWeckEPgt1PNIuny-0DuMP-WYrQnIj21HPfQxcR7d8g6OEn8MGR6YWGzdhdIt5U_WIktgNj4ebIkpA4VwdD_Y25rI4nmtxio7lwv1lmFVmV4slya8v5ie1bpNGe2bPK_Zqs_f3t1LFMiMnIQdSsJBIRQQi-Xd44BeKzuVw" />
</div>

## Tech Stack

- React 19
- Vite
- TypeScript
- Tailwind CSS v4
- Motion
- Lucide React icons

## Run Locally

**Prerequisites:** Node.js 18+

1. Install dependencies:
   `npm install`
2. Create a local env file if you need Gemini access:
   `copy .env.example .env.local`
3. Add your API key in [.env.local](.env.local):
   `GEMINI_API_KEY="your_key_here"`
4. Start the dev server:
   `npm run dev`
5. Open `http://localhost:3000`

## Available Scripts

- `npm run dev` starts the Vite development server.
- `npm run build` creates a production build.
- `npm run preview` serves the production build locally.
- `npm run lint` runs the TypeScript type check.

## Project Structure

- [src/App.tsx](src/App.tsx) composes the page sections.
- [src/components](src/components) contains the individual landing page sections.
- [src/index.css](src/index.css) defines the theme tokens, typography, and utilities.

## Notes

- The current app is a front-end experience; most content is static and image-driven.
- The repo is ready to be pushed to GitHub once your remote and credentials are configured.
