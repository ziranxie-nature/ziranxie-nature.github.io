# Ziran Xie (谢自然) · Pokémon-Themed Academic Homepage

[![ORCID](https://img.shields.io/badge/ORCID-0009--0000--2099--4995-A6CE39?logo=orcid&logoColor=white)](https://orcid.org/0009-0000-2099-4995)
[![Scopus](https://img.shields.io/badge/Scopus-58316303400-E9711C)](https://www.scopus.com/authid/detail.uri?authorId=58316303400)

A bilingual (**English / 中文**) static academic personal homepage for **Ziran Xie (谢自然)**, featuring a Pokémon-inspired visual design—pure HTML/CSS/JS with zero build steps required for GitHub Pages.

## Features

- **Pokémon In-Game Menu Navigation**: Sticky header inspired by Pokémon Bag/Menu UI with a snappy sliding pill indicator and `▶` selection cursor.
- **3D Holo Trainer Card & FGO-Style Card Switcher**:
  - Pointer-tracked 3D perspective tilt and holographic foil engine (`assets/cards/08-14-ziran-xie.png`).
  - Randomly loads one of 5 holo rarities (`Regular Holo`, `Cosmos Holo`, `Rainbow`, `Gold Secret`, `Radiant`) on startup; **left-click** the card to cycle holo effects with a burst animation, and use **`‹` / `›`** arrows to switch card faces.
  - Interactive **Partner Pokémon** widget (`Pikachu`, `Bulbasaur`, `Mewtwo`, `Charmander`) and Gen 9 circular type badges.
- **Hoenn Starter Research Metrics**: Scopus metrics (`Documents`, `Citations`, `h-index`) styled with cropped Hoenn starter backgrounds (`Treecko`, `Torchic`, `Mudkip`).
- **Research Dex (Publications)**:
  - Switchable between **Classic Pokédex** (retro handheld LCD scanlines & hardware controls) and **Rotom Phone** (official coral-red lightning horn, glowing blue eyes, pointed tail & Gen 9 OS cards).
  - Each paper card displays its **JCR Quartile** and **Impact Factor** combined into a Pokémon **`Lv.` indicator** (`★ JCR Q1 | Lv.10.3 (IF)`).
- **Custom Pokémon Section & Footer Artworks**: Distinct translucent Pokémon backdrops for each section and a seamless **Hoenn Ending** (`Latias`, `Latios`, `Brendan`, `May`) full-bleed footer.

## Project Structure

```text
├── index.html          # English homepage (default)
├── zh/
│   └── index.html      # Chinese homepage
├── css/
│   └── style.css       # Layout, Pokémon UI themes & 3D holo shaders
├── js/
│   └── pokemon.js      # 3D tilt, random holo, card deck, nav slider & Dex mode switcher
├── assets/
│   ├── bg/             # Main backdrop, section backgrounds & Hoenn footer banner
│   ├── cards/          # Custom Pokémon card artwork (08-14-ziran-xie.png)
│   └── types/          # Gen 9 circular type SVG icons
└── README.md
```

## Technical Implementation & Credits

- **3D Holographic Card Engine**:
  - Inspired by [`simeydotme/pokemon-cards-css`](https://github.com/simeydotme/pokemon-cards-css).
  - **Pointer-Tracked 3D Physics**: Normalized cursor coordinates inside `#holo-card` dynamically update CSS custom properties (`--pointer-x`, `--pointer-y`, `--rotate-x`, `--rotate-y`, `--bg-x`, `--bg-y`), driving `perspective(750px)` 3D tilt (`rotateX` / `rotateY`) in `js/pokemon.js`.
  - **Pure CSS Foil & Glare Shaders**: Multi-layered CSS gradients (`repeating-linear-gradient`, `radial-gradient`) composited with `mix-blend-mode: color-dodge` (`.holo-shine`) and `mix-blend-mode: overlay` (`.holo-glare`) simulate 5 distinct holo finishes (`Regular Holo`, `Cosmos Holo`, `Rainbow`, `Gold Secret`, `Radiant`) with zero external shader textures.
- **Custom Card Artwork**:
  - The custom Trainer card (`assets/cards/08-14-ziran-xie.png`, `1490×2080` standard TCG aspect ratio) was created with **[PokéCardMaker.net](https://pokecardmaker.net/)** and integrated directly beneath the interactive 3D holo layers.
- **Pokémon Type Icons & UI Details**:
  - Gen 9 circular type badges sourced from [`partywhale/pokemon-type-icons`](https://github.com/partywhale/pokemon-type-icons).
  - Hardware-accelerated sliding navigation indicator (`translate3d` with programmatic `scrollend` lock), dual-mode `Research Dex` (`Classic Pokédex` vs. `Rotom Phone` via `data-frame` CSS theming and inline SVG silhouettes), and `mask-image` alpha-blended Hoenn footer banner.

## Disclaimer

This is a **non-commercial personal academic homepage**. Pokémon and all related characters, names, card templates, and artworks belong to Nintendo / Creatures Inc. / GAME FREAK inc. and their respective original artists.

## Local Preview

Run any static HTTP server from the root directory:

```bash
python -m http.server 8765
```

Then open `http://localhost:8765/` (or `http://localhost:8765/zh/index.html`).

## Deploy to GitHub Pages

1. Create a public repository named `<your-username>.github.io`.
2. Push or upload all files in this directory to the repository root (`main` branch).
3. Go to **Settings → Pages → Source**, select **Deploy from a branch** (`main` / `/ (root)`), and save.
4. *(Optional)* Update the `GitHub` profile link in `index.html` and `zh/index.html` with your GitHub username.
