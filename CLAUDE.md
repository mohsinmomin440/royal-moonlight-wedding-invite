# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page wedding invitation for Yatin & Prarthana, built with React 19, Vite and Tailwind CSS v4. It has a "moonlit" theme: you tap the moon to begin. This is a second, standalone site. The original "Saptabandhan" site lives in `../wedding-website` and is a separate git repo with its own `CLAUDE.md`.

The design takes its direction from a commercial template (thedesigns.live/meera-kabir), but only for section order, kind of palette and kinds of animation. That template's artwork, code and exact look must not be copied: the user asked for a 1:1 clone and was told no. All decorative art here is original inline SVG (moon, lotus divider, birds, hanging diya lamps), plus raster art reused from `../wedding-website/public/images/`.

There is no router, no test suite and no linter. Tailwind runs through `@tailwindcss/vite`. There is no `tailwind.config`: the theme tokens (colours `night`/`midnight`/`dusk`/`gold`/`gold-soft`/`moon`/`rust`/`leaf`, and fonts `font-script` Pinyon Script, `font-display` Marcellus, `font-serif` Cormorant Garamond, plus Gujarati and Devanagari) are in `@theme` in `src/index.css`. The fonts load from Google Fonts in `index.html`.

## Commands

```bash
npm run dev       # dev server (http://localhost:5173)
npm run build     # production build to dist/
npm run preview   # serve dist/
```

Vite refuses to start a second dev server for the same project ("Found another Vite dev process…"). Reuse the running server, or stop the old process first.

Dev-only URL switches, read in `App.jsx` through `import.meta.env.DEV`:
- `?skipIntro` skips the moon intro.
- `?shot` adds the `.shot` class to `<html>`. It shows every Reveal, write-in and draw animation finished, and fixes the hero height at 1000px, for full-page screenshots.
- `?only=<id>` renders one section. The ids are the keys of `SECTIONS` in `App.jsx`: hero, blessing, date, couple, story, moments, events, venue, family.

For visual checks, drive headless Chrome over the DevTools protocol: `Emulation.setDeviceMetricsOverride` at 390px for phones, then `Page.captureScreenshot`. Two things go wrong otherwise. Chrome won't lay out a window narrower than about 500px. And `--screenshot` with `#anchor` or `scrollIntoView` repaints stale content, so use `?only=` instead of scrolling.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds with `BASE_PATH=/<repo>/` and publishes to GitHub Pages. The repo is `mohsinmomin440/wedding-invitation_moonlight`, live at `https://mohsinmomin440.github.io/wedding-invitation_moonlight/`. The Pages source must be set to "GitHub Actions".

Because the site is served from a subfolder, every runtime asset URL must be built from `import.meta.env.BASE_URL`: use `img()` from `src/asset.js` for `public/images`, `photos/` paths in Gallery and Couple, and the audio in MusicButton. Never hard-code `/images/...` in JSX. To reproduce the Pages build in Git Bash: `MSYS_NO_PATHCONV=1 BASE_PATH=/wedding-invitation_moonlight/ npm run build`.

Commits use the repo-local identity `MohsinAli088 <223065563+MohsinAli088@users.noreply.github.com>`. This PC's global Git identity and its signed-in GitHub account belong to someone else. Don't pull credentials out of `../wedding-website`'s remote URL; the user pushes themselves.

## Architecture

**Content.** There are two data files:
- `src/data/content.js` is copied verbatim from `../wedding-website/src/data/content.js`. It holds the docx wording: names, mantras, the seven `events` (Janam 1–7), `family`, `music`, `mapsLink()`. Keep Gujarati, Sanskrit and Hindi text exactly as written. That file's deliberate deviations from the docx are documented in `../wedding-website/CLAUDE.md`; don't "fix" them.
- `src/data/extra.js` holds everything that isn't in the docx: `weddingAt` (the countdown target, Hastmelap 24 Nov 2026 at 18:35 IST), save-the-date parts, hero and blessing lines, `story`, `gallery`, `couplePhoto`, `venue`, `contact`. Items marked PLACEHOLDER are still waiting on real content from the user. Photos go in `public/photos/`.

**Page flow.** `App.jsx` holds `introDone`. While the intro is up, it locks body scrolling and mounts no sections, so scroll animations can't fire unseen. `Intro` calls `onOpen` on the tap, which starts the audio through the `MusicButton` ref: browsers only allow audio to start after a user gesture. It calls `onDone` after the moon-zoom transition. With `prefers-reduced-motion`, the intro is skipped.

**Animation system** (in `components/Decor.jsx` and `index.css`):
- `Reveal` adds `.in` once it enters the viewport. Its `variant` prop sets the effect: `up` (fade up), `write` (pen-stroke wipe), `pop` (overshoot scale), or `none` (only adds `.in`, so CSS in its children can react, as the `.draw` dividers do).
- `write` uses a sliding `mask-image`, **not** `clip-path`. With `clip-path`, Chrome dropped the `.gold-text` gradient text (which uses `background-clip: text`), and the names were invisible.
- Ambient loops are plain CSS classes: `bob`, `swing`, `fly`/`flap`, `flicker`, `ring`, `twinkle`, `shimmer`.
- Every animation needs an entry in the `prefers-reduced-motion` block and the `.shot` block in `index.css`.

**Event cards.** Each card in The Celebrations is wrapped in a `position: sticky` div with `top: 72 + i*14px`, and the cards are spaced `40vh` apart, so they pile up as you scroll. This only works while no ancestor has `overflow: hidden` and the cards use the opaque `.ev-card` background.

**Save the Date.** The scratch card is a `<canvas>` over the real content. Scratching draws with `destination-out`. It counts as revealed when about 45% of sampled pixels are clear, or when the user taps the fallback link. The label is drawn after `document.fonts.load()` resolves, so it doesn't render in a fallback font. Once `weddingAt` has passed, the countdown shows "Just married!".
