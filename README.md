# Impact Travel Asia

Astro website for car and motorcycle rentals, condo stays, and tourist services.

## Development

Run `npm ci`, then `npm run dev`.

## Production

Run `npm run build` to generate `dist/`. Use `npm run preview` to inspect the build. Sites serves `dist/` as configured in `.openai/hosting.json`.

## Editing

- `src/pages/index.astro`: homepage sections
- `src/layouts/BaseLayout.astro`: document metadata and shared styles
- `src/components/`: header, footer, and inquiry dialog
- `src/styles/global.css`: responsive styling
- `src/scripts/booking.js`: service selection, sample offers, and inquiries
- `public/assets/impact-travel-logo.jpg`: original Facebook profile logo

Business contacts and the Horizon 101 mention were verified against the supplied Facebook page. Other offers and rates remain labeled samples. Inquiry text is copied locally and visitors send it through Facebook themselves.
