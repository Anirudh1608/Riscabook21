# 21 Little Chapters of You ❤️

A React + TypeScript interactive birthday scrapbook starter for Rishika.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code or a terminal.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Personalise

- Replace the `[Add a real photo]` placeholders by clicking them while viewing each page.
- Add your own background music at `public/music.mp3`. Music starts only after the visitor presses the music button.
- Edit page text and decorations in `src/App.tsx`, in the `pages` array.
- The portrait on the fictional dream keepsake is intentionally blurred and is not an actual photograph.
- The ID card is clearly marked as a fictional dream keepsake, not an official credential.

## Notes

- The book uses `react-pageflip` for page-turning.
- The hidden surprise appears after the 21st page.
- The card front/back are separate 3D surfaces.
- For best results, test on both desktop and a real mobile device.
- Browser support and page-flip sizing can vary; adjust the `HTMLFlipBook` width/height props if needed.
