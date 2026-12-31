# New Year wish site

React + Vite, no backend. Everything runs in the browser.

    npm install
    npm run dev      # preview while editing
    npm run build    # finished site goes into dist/

## What to edit
| Change | Where |
|---|---|
| Names, year, all text | `src/config.js` |
| The 3 photos | `src/photos/` as `1.jpg`, `2.jpg`, `3.jpg` (jpg/png/webp, not HEIC) |
| Sound on/off (currently off) | `sound` in `src/config.js` |
| Background music (optional) | one `.mp3` in `src/music/`, and set `sound: true` |
| Colours, sizes, animation | `src/styles.css` |

## How it is built
- `src/App.jsx`: scene order and transitions. Open `/?scene=0` to `/?scene=7` to jump to one scene.
- `src/scenes/first.jsx`: 0 greeting, 1 lantern, 2 letter, 3 rockets
- `src/scenes/second.jsx`: 4 promises, 5 toast, 6 photos, 7 finale
- `src/art.jsx`: SVG drawings. `src/fx.js`: stars, fireworks, confetti. `src/sound.js`: sound effects.

## Sharing
Upload the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages).
Anyone with the link can see the photos. Run the build again after every change.
