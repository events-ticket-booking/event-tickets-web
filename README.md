# Event Tickets web app

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.

```sh
npm install
npm run dev      # http://localhost:3000/gallery
npm run lint
npm run build
```

So far it holds the shared components and a gallery to review them. The gallery uses sample data and doesn't need the backend.

| Path | What |
|---|---|
| `src/components/` | Shared components, matching the Android app's `ui/components/` |
| `src/app/gallery/` | The gallery page and its sample data |
| `src/app/globals.css` | Colour roles for light and dark, the same as the Android theme |
| `src/lib/` | API types, money and date formatting |
