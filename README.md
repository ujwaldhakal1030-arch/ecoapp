# Economics Notes — Class 11 (Eco. 303)

Interactive study guide covering all 17 chapters of the Nepal Class 11 Economics curriculum (Eco. 303, 160 teaching hours). Made by **Ujwal Dhakal**.

## Features

- All 17 chapters — full theory notes + worked exercise answers
- Sidebar navigation grouped by unit, with search across every chapter
- Progress tracking (mark chapters complete) saved in your browser
- Bookmarks — save any line/paragraph and find it later under "Saved"
- Reading time estimate per chapter
- Keyboard shortcuts: `/` to search, `←` `→` to move between chapters in the reader, `Esc` to close
- Sound effects (clicks, bookmarks, completion chime, splash sound) — synthesized, no audio files, with a mute toggle
- Nepali / English interface toggle (top of the sidebar) — switches all navigation, labels, and buttons; chapter content itself stays in English
- Opening splash animation
- Confetti celebration when all 17 chapters are marked complete

## Running it locally (VS Code)

1. Install [Node.js](https://nodejs.org/) (v18 or newer) if you don't already have it.
2. Open this folder in VS Code.
3. Open a terminal in VS Code (`` Ctrl+` ``) and run:

   ```bash
   npm install
   npm run dev
   ```

4. Vite will print a local URL (usually `http://localhost:5173`) — open it in your browser, or it should open automatically.

## Building for deployment

```bash
npm run build
```

This produces a `dist/` folder with static HTML/CSS/JS that you can deploy anywhere (Vercel, Netlify, GitHub Pages, or your own server).

To preview the production build locally:

```bash
npm run preview
```

## Project structure

```
src/
  App.jsx           - main app, layout, keyboard shortcuts
  Block.jsx          - renders individual content blocks (paragraphs, headings, bullets, tables)
  Sidebar.jsx         - left navigation, search, progress bar, mute toggle
  HomeView.jsx        - landing page, all-chapters grid, units accordion
  ReaderView.jsx       - chapter reading page, scroll progress, completion + celebration
  BookmarksView.jsx     - saved bookmarks list
  SplashScreen.jsx      - opening animation
  sounds.js          - synthesized sound effects (Web Audio API)
  hooks.js           - localStorage persistence + sound + language hooks
  translations.js       - Nepali/English UI text dictionary
  chaptersData.js       - all chapter content (generated from the source notes)
  index.css           - global styles
```

## Notes

- All your progress, bookmarks, and mute preference are saved in your browser's `localStorage` — they'll persist between sessions on the same browser/device, but won't sync across devices.
- No backend or API keys required — this is a fully static, self-contained app.
