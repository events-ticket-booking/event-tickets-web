# Event Tickets web app

Next.js + Tailwind CSS app. Run with `npm run dev` (gallery on :3000/gallery). Check with `npm run lint && npm run build`.

Related repos in the same organization: `event-tickets-backend`, `event-tickets-android`, `event-tickets-docs`.

## Web UI rules

- Pages build their UI from the shared components in `src/components/`. If none fits, add one there first, then use it.
- Every new or changed component gets an example in `src/app/gallery/Gallery.tsx`, using `sampleData.ts`.
- Use the colour roles in `src/app/globals.css` (same roles as Android); never hard-code colours.
