# InkBlade — 3D Wuxia Boss-Rush Action Game

**InkBlade** is a 100% client-side 3D Wuxia boss-rush action game inspired by *Phantom Blade Zero*, built with **Vanilla JavaScript (ES Modules)**, **Three.js**, **GLSL**, **Web Audio API**, and **Vite** — with zero TypeScript, zero paid APIs, and zero external audio/model dependencies.

---

## Key Features
- **Moonlit Sumi-e Courtyard**: Wet slate stone with specular rain puddles, engraved bagua rune rings, warm flickering perimeter lanterns with ground bounce pools, misty paifang temple gate silhouettes, and 2,600 GPU-driven falling 3D rain streaks (`GLSL`).
- **Tactile Wuxia Combat & Sha-Chi Posture**:
  - Buffered **Twin Ink Blades** (fast 4-hit combo, dual crimson ribbon trails) and **Heavy Odachi** (wide 3-hit posture-breaking arcs) with mid-combo **Switch-Strike** (`+25%` Sha-Chi restore).
  - **Deflect**, **Ghoststep** (electric-blue Brutal Move counter with `0.22×` slow-mo and fading ink-silhouette afterimages warping behind the Boss), **Perfect Dodge** (blazing-crimson unblockable Killer Move counter with `0.30×` slow-mo and `+35%` Sha-Chi restore), and **Execution Strikes**.
- **Two-Phase Boss ("Kurogane, The Rain-Forged")**: Spacing-aware AI with stalking, dash-slash gap closers, Blue/Red Flash tells, and a **Phase II · Ashen Blade** awakening below 50% HP (crimson-storm lighting shift, 4-hit relentless Blue Flash combo, and feint-into-Red-Flash strike).
- **Procedural Web Audio Engine**: Zero-asset synthesized steel clashes, blade whooshes, inharmonic deflect clangs, Blue/Red Flash tells, Ghoststep bass drops, rain ambience, and taiko percussion pulse with independent Master / SFX / Music mix sliders.
- **Google Flow Media Pipeline**: Drop optional `public/media/boss-intro.mp4` and `public/media/boss-theme.mp3` exports for custom cinematics/music (gracefully falls back to a procedural 3D orbiting intro sweep and Web Audio percussion).
- **Full Gamepad & Installable PWA Support**: Plug-and-play HTML5 Gamepad API with dynamic control hints, Pause/Settings menu persisted in `localStorage`, and standalone PWA installability (`manifest.json` + `sw.js`).

---

## Controls

| Action | Keyboard & Mouse | Gamepad (Xbox / PlayStation) |
| :--- | :--- | :--- |
| **Move / Sprint** | `WASD` / `Shift` | Left Stick / `L3` |
| **Light Attack / Combo** | `J` or Left-Click | `X` / `RB` (`Square` / `R1`) |
| **Heavy Posture-Breaker** | `K` or Right-Click | `Y` / `RT` (`Triangle` / `R2`) |
| **Guard / Deflect / Ghoststep** | `L` or `F` | `LB` (`L1`) |
| **Dodge / Perfect Dodge** | `Space` | `B` or `A` (`Circle` / `Cross`) |
| **Switch Weapon / Switch-Strike** | `Q`, `Tab`, or Mouse Wheel | `LT` or D-Pad Left / Right |
| **Pause / Settings** | `Esc` | `Start` (`Options`) |
| **Mute / Stats / Reset** | `M` / `P` / `R` | — |

---

## Local Development

```bash
npm install
npm run dev
```

Build for production (outputs relative `./` asset paths ready for GitHub Pages, Vercel, or itch.io ZIP):

```bash
npm run build
npm run preview
```

---

## Deployment
- **GitHub Pages**: Push to `main` — [.github/workflows/deploy.yml](.github/workflows/deploy.yml) automatically builds and deploys `dist/`.
- **Vercel / Netlify**: Connect the repository with build command `npm run build` and output directory `dist`.
- **itch.io**: Zip the contents of `dist/` and upload as an HTML5 game.
