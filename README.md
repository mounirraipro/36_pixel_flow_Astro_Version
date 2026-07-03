# Pixel Flow Astro Version

Standalone Astro website for `pixel-flow.online`.

## Game

- Main game: Pixel Flow
- Playgama iframe: https://pixel-flow.games.playgama.com/cmq0sj62r00jijr0hhaxxt1wt/index.html?platform_id=playgama
- GTM: GTM-58ST6Z7K

Pixel Flow is a color-matching conveyor puzzle. Players send matching color pieces toward pixel blocks, manage the order of tanks and slots, and clear the board by planning each move before the conveyor fills.

## Development

Install dependencies, build, and preview locally:

```bash
npm install
npm run build
npm run preview
```

The playable iframe shell is served from `public/game/index.html` and the reusable game library lives under `/games/`.
