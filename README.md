# FLWER TILE — J Studio

A browser-based decorative tile designer. Build a tile from layered glaze, motif, corners, frame, centre and pattern, then see it repeated on a wall.

> **Created by Wijaya Kusuma** · J Studio © 2026
> *Karya Wijaya Kusuma.*

## Features

- 8 ready-made recipes (Azure, Amber, Crimson, Onyx, Ice, Jade, Saffron, Slate)
- Live editing of glaze, motif, corners, frame, centre and pattern
- Randomize, Reset, Save as new, Delete
- 8 × 3 tile wall preview with optional **Quarter turns**
- **Markup** export: copy the HTML of any tile
- Light and dark themes
- Responsive: desktop, tablet and mobile
- Custom tiles are saved in your browser (`localStorage`, key `Flower-tile-creator`); no backend

## Run

No build step and no dependencies. Open `index.html` in a modern browser (Chrome, Edge, Safari or Firefox with CSS `:has()`, `oklch()` and relative colour support).

## Deploy (GitHub Pages)

The workflow in `.github/workflows/deploy.yml` publishes the site on every push to `main`.

1. Push the project to a GitHub repository (branch `main`).
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push again (or run the workflow from the **Actions** tab). The site goes live at `https://<username>.github.io/<repository>/`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure |
| `style.css` | Design system, tile engine and responsive rules |
| `script.js` | Tile data, rendering, controls, storage |
| `LICENSE` | MIT licence |
| `.github/workflows/deploy.yml` | GitHub Pages deployment |

## Using the exported markup

The **Markup** button gives a `<span class="tile" …>` snippet. It renders correctly on any page that includes the `.tile` rules from `style.css`.

## License

[MIT](LICENSE) © 2026 Wijaya Kusuma