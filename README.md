# Yatin & Prarthana — Moonlit invitation

A single-page wedding invite (React 19 + Vite + Tailwind CSS v4) in the flow of a
"tap the moon" digital invitation:

1. Intro — tap the moon to begin (starts the music)
2. Hero — names, "Together with their families", scroll cue
3. Blessing — શ્રી ગણેશાય નમઃ, shloka, kuldevi lines
4. Save the Date — scratch-to-reveal gold foil + live countdown
5. Couple — arched photo, groom & bride with parents
6. Our Story — timeline
7. Our Moments — photo gallery with lightbox (← → Esc)
8. The Celebrations — all seven Janam events, each with a map link
9. Venue — Google Maps button
10. With Best Compliments From — family list, contact, sign-off

## Edit content
- `src/data/content.js` — copied from `../wedding-website`, the docx wording (events, family, names).
- `src/data/extra.js` — everything not in the docx. Lines marked **PLACEHOLDER** need real content:
  - couple photo → `public/photos/couple.jpg`, then `couplePhoto: 'couple.jpg'`
  - gallery → files in `public/photos/`, listed in `gallery: [...]`
  - `story` milestones, `contact` name and phone

## Commands
```bash
npm run dev      # http://localhost:5173
npm run build    # → dist/
```
Dev-only URL switches: `?skipIntro`, `?shot` (shows every section without scroll animations),
`?only=<id>` (renders one section: hero, blessing, date, couple, story, moments, events, venue, family).
