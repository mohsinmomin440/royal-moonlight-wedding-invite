# Kajal weds Mihir · Wedding Invite

#TheMKStory: a moonlit, single-page wedding invitation built with React 19, Vite and Tailwind CSS v4.

## Commands

```bash
npm install
npm run dev       # dev server (http://localhost:5173)
npm run build     # production build to dist/
npm run preview   # serve dist/
```

## Editing content

Almost all invite content lives in `src/data/inviteData.ts`:

- `EVENTS`: Mayra, Sangeet, Carnival and Wedding. Leave `time` / `place` as `''` to show "to be announced"; filling `place` also shows a "View on Map" button.
- `RSVP_CONTACTS`: add `{ name, phone }` entries for the closing RSVP panel.
- `TARGET_WEDDING_DATE`: the countdown target.
- `STORY_CHAPTERS` and `PHOTOS`: the story and gallery.

Artwork, photos and music are served locally from `public/media/`.

## Deployment

- **Vercel**: builds with base `/` (see `vercel.json` for caching).
- **GitHub Pages**: `.github/workflows/deploy.yml` builds on every push to `main` with `BASE_PATH=/<repo-name>/`, which `vite.config.ts` uses as the base.
