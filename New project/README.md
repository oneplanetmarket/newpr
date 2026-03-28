# One Planet Market

One Planet Market is a modern, responsive startup website built with Next.js, React, TypeScript, and Tailwind CSS. It presents the brand story, mission, sustainability approach, and artisan-focused value proposition through a polished multi-page experience.

## Stack

- Next.js 15.5.3
- React 19
- TypeScript
- Tailwind CSS 4
- App Router

## Local setup

### Option 1: use a normal Node install

1. Install Node.js 22 or newer.
2. Install dependencies:

```powershell
npm install
```

3. Start the development server:

```powershell
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000).

### Option 2: use the portable Node runtime already included in this workspace

Install dependencies:

```powershell
.\.tools\node-v22.14.0-win-x64\npm.cmd install
```

Run the development server:

```powershell
$env:Path = "$PWD\.tools\node-v22.14.0-win-x64;$env:Path"
.\.tools\node-v22.14.0-win-x64\npm.cmd run dev
```

## Production build

```powershell
npm run build
npm run start
```

Portable runtime version:

```powershell
$env:Path = "$PWD\.tools\node-v22.14.0-win-x64;$env:Path"
.\.tools\node-v22.14.0-win-x64\npm.cmd run build
.\.tools\node-v22.14.0-win-x64\npm.cmd run start
```

## Notes

- Fonts are loaded with `next/font`.
- The contact form is intentionally UI-only for this first version and stores submission state locally in the browser.
- All copy is original and avoids unsupported scale claims.

## Project structure

```text
app/
  about/
  contact/
  for-artisans/
  how-it-works/
  mission-vision/
  sustainability/
  globals.css
  layout.tsx
  page.tsx
components/
  contact-form.tsx
  cta-banner.tsx
  mobile-nav.tsx
  page-hero.tsx
  section-heading.tsx
  site-footer.tsx
  site-header.tsx
lib/
  site.ts
```
