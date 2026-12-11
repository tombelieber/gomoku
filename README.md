<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/logo-light.svg">
    <img alt="Gomoku" src="./docs/assets/logo-dark.svg" width="420">
  </picture>
</p>

<h3 align="center">Think you can beat a Rust + WebAssembly AI at the world's oldest strategy game?</h3>
<p align="center">Minimax + alpha-beta pruning compiled to WASM &middot; React 19 PWA &middot; 11 languages &middot; zero signup.</p>

<p align="center">
  <b>English</b> &middot; <a href="README.zh-TW.md">繁體中文</a> &middot; <a href="README.zh-CN.md">简体中文</a> &middot; <a href="README.ja.md">日本語</a> &middot; <a href="README.ko.md">한국어</a> &middot; <a href="README.de.md">Deutsch</a> &middot; <a href="README.es.md">Español</a> &middot; <a href="README.fr.md">Français</a> &middot; <a href="README.it.md">Italiano</a> &middot; <a href="README.nl.md">Nederlands</a> &middot; <a href="README.pt.md">Português</a>
</p>

<p align="center">
  <a href="https://github.com/tombelieber/gomoku/stargazers"><img alt="GitHub Stars" src="https://img.shields.io/github/stars/tombelieber/gomoku?style=flat-square&color=D97706&logo=github&logoColor=white&label=Stars"></a>
  <a href="./engine"><img alt="Rust + WASM" src="https://img.shields.io/badge/Rust-WebAssembly-DEA584?style=flat-square&logo=rust&logoColor=000"></a>
  <a href="./web"><img alt="React 19 + TypeScript" src="https://img.shields.io/badge/React%2019-TypeScript-3178C6?style=flat-square&logo=react&logoColor=white"></a>
  <a href="./LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-E3B341?style=flat-square"></a>
</p>

<p align="center">
  <a href="https://open-gomoku.pages.dev"><img src="https://img.shields.io/badge/%E2%96%B6%EF%B8%8F%20Play%20Now-open--gomoku.pages.dev-D97706?style=for-the-badge&labelColor=18181B" alt="Play Now" /></a>
  <a href="https://x.com/Tangwingho"><img alt="Follow @Tangwingho on X" src="https://img.shields.io/badge/X%20%40Tangwingho-000000?style=for-the-badge&logo=x&logoColor=white"></a>
  <a href="https://www.threads.com/@tomtang3.ai"><img alt="Follow @tomtang3.ai on Threads" src="https://img.shields.io/badge/Threads%20%40tomtang3.ai-101010?style=for-the-badge&logo=threads&logoColor=white"></a>
</p>

<p align="center">
  &#11088; <em>Star this repo if the Master AI beat you (or if you somehow beat it).</em>
</p>

<div align="center">
  <a href="https://github.com/tombelieber/gomoku/releases/download/v1.5.10/gomoku-promo.mp4">
    <img src="./docs/assets/demo-reel.gif" alt="Gomoku Rust + WebAssembly AI live gameplay demo" width="820" />
  </a>
</div>

<p align="center">
  <b>Free. No signup. No download. Just play.</b> &middot;
  <a href="https://github.com/tombelieber/gomoku/releases/download/v1.5.10/gomoku-promo.mp4">Watch full 1080p MP4 with sound</a> &middot;
  <a href="./docs/assets/preview-strip.png">4-panel reel</a> &middot;
  <a href="./docs/assets/CREDITS.md">Audio credits</a>
</p>

---

<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/en/screenshots/midgame.png" alt="Gameplay with timer and controls" width="280" />
      <br /><b>Real-time Gameplay</b>
      <br /><sub>Turn timer, AI thinking indicator, undo — all at your fingertips</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/en/screenshots/win.png" alt="Game end screen" width="280" />
      <br /><b>Can You Beat the AI?</b>
      <br /><sub>Dramatic endings with animated kaomoji — win or lose</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="assets/zh-TW/screenshots/settings.png" alt="Settings sheet" width="280" />
      <br /><b>Customize Everything</b>
      <br /><sub>5 difficulty levels, play as Black or White, W/L/D stats</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/zh-TW/screenshots/replay.png" alt="Move-by-move replay" width="280" />
      <br /><b>Review Any Game</b>
      <br /><sub>Step through moves, see AI thinking time</sub>
    </td>
  </tr>
</table>

---

## Why This One?

- **Unbeatable AI** — Rust-powered engine compiled to WebAssembly. Sub-100ms moves. Good luck.
- **Runs in your browser** — No app to install, no account to create. Works on any device.
- **Mobile-first** — Touch-optimized for phones and tablets. Instant load.
- **11 languages** — English, 繁體中文, 简体中文, 日本語, 한국어, Deutsch, Español, Français, Italiano, Nederlands, Português.
- **Game history & replay** — Every game saved. Step through any past match move-by-move.

---

<details>
<summary><b>For Developers</b></summary>
<br />

```bash
git clone https://github.com/tombelieber/gomoku.git
cd gomoku
bun install
bun run build:engine   # Compile Rust → WASM
bun run dev            # http://localhost:5173
```

**Prerequisites:** [Rust](https://rustup.rs/) · [Bun](https://bun.sh) · [wasm-pack](https://rustwasm.github.io/wasm-pack/installer/)

| Layer | Tech |
|-------|------|
| Engine | Rust, WebAssembly, wasm-pack |
| Frontend | React 19, TypeScript, Zustand, Vite |
| Hosting | Cloudflare Pages |

**AI Engine Benchmark** (minimax + alpha-beta pruning, mid-game position):

| Difficulty | Search Depth | Candidates/Node | Native (M1 Max) | WASM (Browser) |
|------------|--------------|-----------------|-----------------|----------------|
| Easy       | 1            | all             | < 1 ms          | < 1 ms         |
| Medium     | 2            | all             | < 1 ms          | < 1 ms         |
| Hard       | 4            | 15              | ~9 ms           | ~30 ms         |
| Expert     | 6            | 10              | ~35 ms          | ~150 ms        |
| Master     | 8            | 8               | ~312 ms         | ~1.2 s         |

See [CONTRIBUTING.md](CONTRIBUTING.md) and [ARCHITECTURE.md](docs/ARCHITECTURE.md) for deep dives.

</details>

---

<p align="center">
  <a href="./LICENSE">MIT</a> &mdash; <a href="https://open-gomoku.pages.dev">open-gomoku.pages.dev</a> &middot; Built by Tom Tang (<a href="https://x.com/Tangwingho">X <code>@Tangwingho</code></a> &middot; <a href="https://www.threads.com/@tomtang3.ai">Threads <code>@tomtang3.ai</code></a> &middot; <a href="https://github.com/tombelieber">GitHub <code>@tombelieber</code></a>)
</p>
