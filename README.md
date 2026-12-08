# 墨刃 · InkBlade

**InkBlade** is a 100% client-side 3D Wuxia (*Murim*) open-world action RPG rendered in a stylized **Sumi-e Ink-Wash & Moonlit Realism** aesthetic. Built from scratch with **Pure Vanilla JavaScript (ES Modules)**, **Three.js**, **GLSL shaders**, and **Web Audio** — zero TypeScript, zero backend servers, and zero paid APIs.

---

## Highlights & Feature Overview

### Vast `10,000 × 10,000` Open World & Living Murim Realm
- **5 Distinct Biomes:** *Wayfarer Sakura Sanctuary*, *Emerald Bamboo Sea*, *Crimson Maple Ruins*, *Golden Ginkgo Summit*, and *Indigo Wisteria Gorge*, powered by a two-tier adaptive player-centered terrain system (`840m × 840m` high-detail mesh smoothly clipped into a `10,000 × 10,000` horizon terrain for rock-solid 60 FPS).
- **Regressor Awakening Start:** Begin unarmed outside a weathered ruined hut in the southwestern Bamboo Foothills, standing before a natural forkroad leading to *Blossom-Creek Market Town* or *Sakura Mirror Lake & Wayfarer Shrine*.
- **2 Monumental Murim Villages (48 Buildings & 30 Active NPCs):** *Blossom-Creek Market Town* and *Cloud-Mist Ridge Outpost* built on wide orthogonal sandy avenues with 30 distinct NPCs running daily walking patrols, street commerce, smithing, alchemy, and tea-house routines.
- **3 Colossal 3-Tiered Manhwa Faction Citadels (~300 GPU-Instanced Disciples):**
  - **Heavenly Demon Cult** (*Nine-Nether Obsidian Citadel*)
  - **Orthodox Murim Alliance** (*Ten-Thousand-Sword White-Jade Citadel*)
  - **Unorthodox Crimson Alliance** (*Black-Iron Ravine Crimson Fortress*)
  - Each `240m × 320m` fortress features 3 stepped tiers, walkable grand staircases, glowing Qi-Barriers unsealed via progressive Gate Guardian gauntlets or Faction Standing, 9 interactive Sect Lieutenants, and ~100 GPU-instanced disciples per stronghold.
- **18 Hidden & Guarded 3D Treasure Chests:** 5 sculpted 3D chest tiers (*Weathered Bamboo Coffer* → *Gilded Sovereign Treasury*) tucked behind waterfalls, atop climbable plateaus, in bamboo canyons, and inside Citadel Vaults.

### High-Speed Murim Martial Arts Combat
- **Barehanded-First & Integrated Kicking System:** Start unarmed with crisp palm/fist strings and chain `[X]` 4-stage acrobatic martial-arts kicks seamlessly mid-combo with any weapon.
- **8 Murim Weapons & 5 Realm Tiers:** *Twin Blades*, *Odachi*, *Jian*, *Wuxia Spear*, *Chained Sabers*, *Iron Fan*, *Meteor Hammer*, and *Moonlit Staff* — forgeable across 5 Murim tiers (*Mortal Iron* → *Earth-Grade Steel* → *Sky-Rank Spirit* → *Saint-Grade Divine* → *Heavenly Sovereign*) with evolving GLSL ribbon trails.
- **Precision Defense & Mobility:** Sekiro-inspired **Deflect (`RMB`)**, **Sha-Chi Posture Breaks**, **Ghoststep** behind-the-back counters on Blue Flash attacks, **Shadow-Blink (`B`)**, **Cloud-Vault Double Jump & Plunge Slam (`V`)**, **Cliff Climbing**, **River/Lake Swimming**, and **Rideable Murim Mounts (`G`)** with highway gallop bonuses and dismount cavalry strikes.
- **5 `[R]` Secret Martial Arts Ultimates:** *Gale-Blade Crescent*, *Crimson Lotus Cyclone*, *Eight-Trigram Mountain Crusher*, *Ten-Thousand-Sword Sky Rain*, and *Nine-Nether Heavenly Demon Annihilation*.
- **10 Towering Unique Bosses & 50 Mob Archetypes:** Every boss features custom tactical dodge/block AI, arena quirks, multi-phase transitions, dedicated boss soundtrack routing, and a skippable first-encounter calligraphy intro sweep.

### Progression, Atmosphere & Immersion
- **5-Act Regressor Chronicle (`[J]`) & 3 Dynamic World Events:** Full 5-Act story questline with HUD objective tracker, Villager Bounties, Sect Directives, and recurring dynamic open-world encounters (*Merchant Caravan Ambush*, *Faction Border Skirmish*, *Mythical Beast Surge*).
- **Icon-First RPG Grid UIs:** Centralized vector SVG icon library (`IconLibrary.js`) powering the `[I]` Armory & Stat Inspector, `[K]` Meridian Constellation Skill Tree, 4-Piece Armor Sets, 5 Classic Murim Enhancement Pills (`[Z]`/`[C]`), Boss Talismans, and Village/Faction Shops.
- **Dynamic Day/Night Cycle & Pooled GPU Biome Weather:** Smooth 4-phase atmosphere (`Morning Mist`, `Bright Noon`, `Golden Dusk`, `Lantern Night` + `Auto 7m` cycle) with single-draw-call biome particles and positional Web Audio ambient foley (rivers, bamboo breeze, village murmur, temple chimes).
- **Dynamic Multi-Folder Soundtrack (`scenic/`, `battle/`, `bosses/`):** Auto-discovering dual-deck crossfade audio router with real embedded ID3 title parsing and an in-game Pause Menu jukebox.
- **Sumi-e Photo Mode (`[P]`):** Pause the world anytime for free-orbit/pan/zoom framing, FOV slider (`28°–75°`), real-time Time-of-Day scrubbing, 4 visual filters (*Vibrant Murim*, *Classic Sumi-e*, *Moonlit Jade*, *Crimson Moon*), and one-click PNG screenshot export.
- **3-Slot Persistent Saves + Sparring Dojo & Guided Tutorial:** Full `localStorage` save slots with JSON import/export, New Game+ ascension, Character Creator, and a dedicated Sparring Dojo Lobby.

---

## Controls

### Keyboard & Mouse
| Action | Key / Input |
| :--- | :--- |
| Move | `W` `A` `S` `D` |
| Camera Orbit | Mouse Move (Click canvas to lock) |
| Light Attack / Combo | `LMB` Tap |
| Heavy / Guard-Break Attack | `LMB` Hold or `F` |
| Integrated Martial Kick Chain | `X` |
| Deflect / Guard | `RMB` (Tap to Deflect, Hold to Guard) or `L` |
| Dodge Roll / Sprint / Wall-Jump | `Space` (Tap = Roll, Hold = Sprint) |
| Cloud-Vault Jump / Double-Jump / Climb | `V` |
| Shadow-Blink Warp Dash | `B` |
| Secret Martial Art Ultimate | `R` |
| Ink Healing Gourd | `H` |
| Cycle / Consume Murim Pill | `Z` / `C` |
| Summon / Dismiss Mount | `G` |
| Switch Weapon / Barehanded Mode | `Q` (or `1`) / `0` |
| Toggle Hard Lock-On | `Tab` |
| Interact / Execute / Talk / Chests | `E` |
| Armory & Inventory | `I` |
| Meridian Skill Tree & Cultivation | `K` |
| Regressor Chronicle Quest Log | `J` |
| Interactive World Map & Bestiary | `M` |
| Sumi-e Photo Mode | `P` |
| Pause / Settings / Jukebox / Time of Day | `Esc` |
| Mute Audio / Toggle FPS Stats | `U` / `F3` |

### Gamepad (Standard Xbox / PlayStation Layout)
- **Left Stick / Right Stick:** Move / Camera Orbit
- **RB / X:** Light Attack · **RT:** Heavy Attack · **B:** Kick / Hold Sprint
- **LB:** Deflect / Guard · **A:** Dodge Roll · **Y:** Cloud-Vault Leap · **L3:** Shadow-Blink
- **D-Pad Left/Right:** Switch Weapon · **D-Pad Up:** Ink Healing Gourd · **R3:** Toggle Lock-On

---

## Tech Stack & Architecture

- **Runtime:** Pure Vanilla JavaScript (ES Modules), HTML5, CSS3 — **zero TypeScript**, **zero UI frameworks**.
- **3D & Shaders:** Three.js + custom GLSL vertex/fragment shaders (sky dome, animated ink-water, terrain clip-blending, sword & kick ribbon trails, rain/biome weather, rice-paper grain vignette).
- **Audio:** Dual-deck Web Audio / HTML5 streaming soundtrack manager + procedural Web Audio combat foley & spatial ambient loops.
- **Bundler:** Vite (`npm run dev`, `npm run build`).

```text
src/
├── main.js                   # Core fixed-timestep loop, scene orchestration & input wiring
├── animation/                # Procedural humanoid/martial animation curves
├── audio/                    # Procedural combat SFX, taiko fallback & spatial world foley
├── camera/                   # Free third-person, soft/hard lock-on, boss intro sweep & photo cam
├── combat/                   # Hitboxes, deflects, Ghoststep, 10 Bosses, BossAI & 50 Mob catalog
├── entities/                 # Fighter rig, RoamingEnemy, VillageNPC & GPU-instanced FactionCrowd
├── input/                    # Keyboard/mouse + gamepad manager with action buffering
├── media/                    # Dual-deck soundtrack crossfade router & ID3 metadata reader
├── progression/              # Inventory, 5-Tier Weapons, Manuals, Pills, Skills, Factions, Quests & Saves
├── shaders/                  # GLSL shaders (water, trails, rain, cel/ink style)
├── ui/                       # HUD, IconLibrary, Armory, Meridian Tree, WorldMap, QuestLog, PhotoMode
├── vfx/                      # Ink outlines, sword ribbons, sparks, blood-ink & Qi absorption motes
└── world/                    # 10000×10000 OpenWorld, AtmosphereSystem, TraversalSystem & MountSystem
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build production bundle
npm run build
```

---

## Credits & Notes
- All 3D models, animations, GLSL shaders, SVG game icons, procedural SFX, and ambient foley are generated 100% client-side in code.
- Optional custom `.mp3` soundtrack tracks can be dropped into `public/media/scenic/`, `public/media/battle/`, and `public/media/bosses/` (configured via `public/media/manifest.json`) for automatic ID3 title detection and dynamic crossfade routing.
