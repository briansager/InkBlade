# InkBlade — Development Plan

**InkBlade** is a 3D Wuxia boss-rush action game inspired by *Phantom Blade Zero*, built 100% client-side with **Vanilla JavaScript (ES Modules)**, **Three.js**, **GLSL**, and **Vite** (no TypeScript, zero paid APIs or external runtime dependencies).

---

## Architecture & Technical Pillars
- **Rendering**: Three.js `WebGLRenderer` with ACES Filmic tone mapping, soft shadows, clamped HiDPI (`<= 2`), exponential ink-wash fog, and custom GLSL shaders (rain, ink-wash trails, rune glow, hit/flash effects).
- **Simulation**: Fixed-timestep game loop (`dt` clamped to prevent spiral of death) with clean separation between `scene`, `entities`, `camera`, `input`, `combat`, `audio`, and `ui`.
- **Visual Direction**: Sumi-e ink-wash martial arts aesthetic — wet obsidian courtyard stone, warm flickering temple lanterns, mist-shrouded silhouettes, stark crimson/gold accents, and crisp silhouette readability.

---

## Milestones

### M1: 3D Ink-Wash Arena, Articulated Fighters & Lock-On Camera ✅ Complete
- **Project Scaffold**: Vite vanilla JS setup (`index.html`, `package.json`, `vite.config.js`, modular `src/`).
- **Game Loop & Renderer (`src/main.js`)**: Fixed-timestep accumulator with clamped `dt`, `WebGLRenderer` (antialias, PCFSoftShadowMap, `ACESFilmicToneMapping`, HiDPI capped at 2), responsive resize handling, and `P` key FPS/frame-time stats overlay toggle.
- **Rain-Soaked Wuxia Courtyard (`src/scene/Arena.js`)**:
  - Reflective dark wet stone circular combat ring with engraved concentric runes/rings.
  - Perimeter stone temple lanterns with warm flickering point lights and glowing cores.
  - Distant misty torii/pillar silhouettes and dense `THREE.FogExp2` atmosphere.
  - Falling 3D rain streaks (`THREE.Points`) with continuous looping and wind slant.
- **Articulated Procedural Fighters (`src/entities/Fighter.js`)**:
  - Hierarchical 3D humanoid rigs (pelvis, torso, head, straw hat / headband, flowing cloak panels, articulated shoulders/arms/legs, held katana/blade).
  - Distinct ink-black + crimson (Player) and ink-black + antique gold (Boss) palettes.
  - Procedural idle breathing, walk/strafe/sprint limb cycles, dodge-roll animation with invulnerability visual cue, and smooth lock-on facing.
- **Lock-On Camera (`src/camera/LockOnCamera.js`)**: Third-person action camera framing both Player and Boss simultaneously, smoothly orbiting as the player strafes and shifting dynamically during dodges.
- **Input & Bounds (`src/input/InputManager.js`)**: Camera-relative `WASD` movement, `Shift` sprint/dash, `Space` dodge roll with i-frames, circular arena radius constraint, and minimal bottom-left control hint overlay.

### M2: Combat Core, Sha-Chi Posture, 3D Sword Trails & Web Audio SFX ✅ Complete
- **Melee Combo System**: Light/heavy attack chains with startup, active hit, and recovery frames, hitstop freeze-frames, and root-motion lunges.
- **Sha-Chi (Posture) & Guard System**: Guarding, posture bar buildup/decay, guard breaks, and high-damage riposte/execution windows.
- **3D Ink-Wash Sword Trails**: Ribbon/mesh blade trails driven by custom GLSL shaders (sumi-e brush ink streaks with crimson/gold edge highlights).
- **Procedural Web Audio SFX**: Synthesized steel clashes, wind whooshes, rain ambience, footsteps on wet stone, and heavy posture-break resonance using Web Audio API.

### M3: Boss AI, Blue/Red Flash Tells, Ghoststep Parry & Weapon Switching ✅ Complete
- **Boss State Machine**: Spacing, circling, multi-hit combos, gap-closers, and punish windows.
- **Blue/Red Flash Tells**:
  - **Blue Flash** (deflectable/parryable heavy strikes) with crisp visual/audio glint.
  - **Red Flash** (unblockable perilous attacks) requiring timed Ghoststep dodge.
- **Ghoststep Parry & Perfect Dodge**: Time-dilation micro-slowmo, ink-burst afterimage, and instant counter-slash behind the boss.
- **Weapon Switching (Phantom Edges)**: Instant mid-combo swap between dual fast ink-blades and heavy crescent broadsword with distinct movesets and trail shaders.

### M4: Calligraphy HUD, Phase 2 Boss & Google Flow Intro Video/Audio Integration ✅ Complete
- **Calligraphy HUD**: Sumi-e ink-brush health & Sha-Chi bars, boss title calligraphy banner, subtle phase/stance indicators, and damage/parry feedback.
- **Phase 2 Boss Transformation**: Mid-fight arena lighting shift (crimson moon/storm intensification), new aerial/ink-wave attack patterns, and heightened aggression.
- **Intro Cinematics & Audio Integration**: Optional client-side Google Flow-generated intro video/audio playback seamlessly transitioning into the live 3D arena with skip support.

### M5: Lighting & Readability Overhaul, Title Screen, Gamepad, Pause/Settings, PWA & Deployment ✅ Complete
- **Lighting & Readability Overhaul**: Brightened ACES Filmic exposure (`1.42`), silver-blue moonlit `HemisphereLight` + strong moonlight `DirectionalLight`, lighter mist `FogExp2`, warm lantern ground bounce pools, brighter engraved rune rings, and custom Fresnel rim-light highlights on both fighters.
- **Title Screen & Pause/Settings**: Live ambient-orbit 3D courtyard title screen (`ENTER DUEL` + dual Keyboard/Gamepad `CONTROLS` modal), frosted-ink `Esc`/`Start` Pause Menu with `localStorage`-persisted Master/SFX/Music sliders and `HIGH` / `PERFORMANCE` quality toggle.
- **HTML5 Gamepad API**: Full controller polling (`Left Stick`, `X/RB`, `Y/RT`, `LB`, `B/A`, `LT/D-Pad`, `Start`), `GAMEPAD CONNECTED` toast, and dynamic control-hint switching.
- **PWA & Deployment**: Standalone `manifest.json`, offline-ready `sw.js`, SVG icons, relative `./` Vite base config, GitHub Pages workflow (`.github/workflows/deploy.yml`), and portfolio `README.md`.

### M6: 3D Sumi-e Ink Stickman Art Direction Overhaul & Mixamo `.glb` Pipeline ✅ Complete
- **3D Ink-Brush Stickman Fighters**: Pitch-black tapered ink-brush stickman anatomy with glowing eye-slit accents, Player conical straw hat + dynamic 4-segment flowing crimson scarf, and Boss broader-shouldered ink silhouette + tattered cape strips + whipping antique-gold headband ribbons + oversized ink-steel odachi.
- **Bright Rice-Paper 3D Diorama**: Luminous parchment sky/fog (`#e6e1d6`) shifting to Crimson Ink Dusk (`#d9b5ac`) in Phase 2, hand-brushed Ensō calligraphy courtyard floor, swaying ink-wash bamboo groves, crimson paper lanterns, Shan Shui ink mountain ridges, diagonal ink-rain strokes, and wind-blown crimson maple leaves.
- **GLSL Ink-Outline & Mixamo `.glb` Pipeline**: Inverted-hull GLSL sumi-e ink outlines with live `SUMI-E INK` / `MOONLIT REALISM` Pause toggle, plus zero-error `GLTFLoader` + `AnimationMixer` pipeline (`public/models/player.glb`, `boss.glb`) with silent procedural stickman fallback.

### M7: Phase 2 Invulnerability Fix, Open-World Sumi-e Terrain & Character Customization ✅ Complete
- **Phase 2 Transition Exploit Fix**: Boss is 100% invulnerable (`isTransitioning`) with an immediate radial knockback pulse on trigger, a second eruption shockwave at 0.72s, and instant active pressure upon completion.
- **260×260 3D Sumi-e Open World (`OpenWorld.js`)**: Interconnected Central Wayfarer Shrine, Misty Courtyard Ruins (Kurogane), animated GLSL sumi-e river with 2 walkable arched wooden bridges, elevated West Shan Shui Mountain Overlook, East Autumn Bamboo Crossing, `getTerrainHeight` + riverbank/railing collisions, and top-right circular Sumi-e Minimap.
- **Free Exploration ↔ Lock-On Camera**: Mouse-drag / `E`-`C` / Right-Stick orbit + `Tab` / Middle-Click / `R3` lock-on toggle with automatic engagement in Kurogane's Courtyard.
- **Character Class & 3D Stickman Creator (`CharacterCreator.js`)**: Live 3D rotating stickman preview from Title Screen with 3 classes (*Shadow Ronin*, *Iron Juggernaut*, *Wind Dancer*), 4 headgear options, 3 scarf/mantle styles, and 5 ink accent/eye glow colors persisted in `localStorage`.

### M8: PBZ / Elden Ring Control Overhaul, Open-World Refinement & Shrine Interaction ✅ Complete
- **PBZ / Elden Ring Controls (`InputManager.js`)**: Canvas right-click `contextmenu` suppressed; **Right-Click Tap (`<200ms`)** = Light Combo, **Right-Click Hold (`>=200ms`)** = automatic Heavy Attack with blade charge glint, **Left-Click** = Deflect / Ghoststep / Guard, **`Space` Tap (`<220ms`)** = Dodge / Perfect Dodge, **`Space` Hold / `Shift`** = Sprint, **`Wheel`/`Q`** = Weapon Switch / Switch-Strike, **`MMB`/`Tab`** = Lock-On toggle, **`E`** = Interact (Wayfarer Shrine heal & ready for chests/NPCs), plus full matching Gamepad layout (`RB`/`X` Tap, `RT`/Hold `RB`, `LB`, `B`/`A` Tap, Hold `B`, `D-Pad`/`Y`, `R3`, `Start`).
- **Title Screen Sparring Dojo Quick-Launch**: Jump straight into Kurogane's Courtyard or explore the full 260×260 Sumi-e Open World from the Central Wayfarer Shrine.

### M9: 4 Unique Open-World Bosses, Landmark Encounters & Encounter Leash System ✅ Complete
- **4 Regional 3D Stickman Bosses (`BossRoster.js`, `Fighter.js`, `BossAI.js`, `CombatSystem.js`)**:
  - **Kurogane, The Rain-Forged** (*North — Misty Courtyard Ruins*, Odachi), **Lady Vermilion, Lotus Spearman** (*East — Autumn Bamboo Crossing*, Ink-Steel Spear + backstep hops + leaping Red Flash dive), **Master Zenkō, Mountain Hermit** (*South-West Peak — Shan Shui Mountain Summit*, Sage Hat + prayer beads + Iron Bo Staff + shockwave slams), and **Kageyama, Mirage Assassin** (*West — Shadow River Gorge*, Hooded + Dual Shadow Sickles + ink-decoy lateral blink-dashes).
- **Encounter Leash, Persistence & Dojo Selector**: Proximity engagement with dynamic Boss HUD seal/name/Phase 2 banners, automatic disengage & leash reset when retreating outside landmark bounds, `localStorage` slain progression with Wayfarer Shrine `[E]` reset & Minimap markers, open-world `BOSS VANQUISHED` banner, and a 4-boss selector in **Sparring Dojo**.

### M10: Open-World Treasure Chests, Expanded 5-Weapon Arsenal & Shrine Blacksmith Upgrades ✅ Complete
- **Inventory & Forging Economy (`Inventory.js`)**: `localStorage`-persisted unlocked weapons, Primary/Secondary loadout slots, `+0` to `+5` weapon upgrades, Spirit Ink, Ink Forging Stones, and opened chest tracking.
- **7 Open-World Treasure Chests & Wandering Ink Blacksmith**: Hinged sumi-e ink & gold chests with vertical golden beacons, minimap chest markers, golden ink loot bursts, and an interactive Wayfarer Shrine Blacksmith (`[E]` nearby or `[I]` anytime) with Armory equip slots, `+1`–`+5` forging, and `Reset World Bosses`.
- **5-Weapon Player Arsenal & Trail Evolution**: *Twin Ink Blades*, *Heavy Odachi*, *Crimson Lotus Spear* (extended reach), *Mountain Iron Staff* (radial shockwave finisher), and *Shadow Twin Sickles* (ultra-fast flanking flurry), with evolved `+3` gold-crimson luminescence and `+5` sovereign ribbon trails.

### Shadow Fight 2–Inspired 3D Fluid Martial Arts Animation & Anatomical Silhouette Overhaul ✅ Complete
- **Sculpted Minimalist Ink Silhouettes (`Fighter.js`)**: Replaced uniform stick cylinders with shared tapered `LatheGeometry` muscle-group silhouettes (V-tapered `upperChest`, deltoid caps, athletic `lowerSpine` waist, grounded `pelvis`, bicep/tricep `upperArm`, sculpted `forearm` + gripping `hand`, quad `thigh`, gastrocnemius `shin` + articulated `foot`, and independent `neck`) with subtle Fresnel rim highlights.
- **Multi-Joint Spine & Kinetic-Chain Combat (`Fighter.js`, `CombatSystem.js`)**: Full `pelvis -> lowerSpine -> upperChest -> neck -> head` hierarchy with 35° angled low martial-arts ready stances per weapon, 3-phase cubic-out swing curves (`Windup Coil -> Hip-Before-Shoulder Explosive Snap -> Follow-Through`), crisp Deflect parry flicks, articulated stride with knee-drive & velocity banking, and reactive cloth physics.

### M11: Level-Up Attributes, Interactive 3-Branch Skill Tree & 3-Slot Save Persistence ✅ Complete
- **XP, Leveling & 4 Core Attributes (`ProgressionSystem.js`, `Fighter.js`, `CombatSystem.js`)**: XP earned from defeating bosses (with bonus +1 Skill Scroll on first-time kill of each regional boss), opening treasure chests (+65 XP), and landing Deflects/Ghoststeps/Perfect Dodges; `Vitality` (+25 HP), `Spirit` (+20 Sha-Chi & faster regen), `Might` (+4.5% ATK / +3.5% posture break), and `Agility` (-3% Dodge CD, +Speed, wider parry/dodge grace) with `LEVEL UP · CULTIVATION ASCENDED` banner & golden aura burst.
- **Interactive 3-Branch Sumi-e Skill Tree (`SkillTreeUI.js`)**: Accessible via `[K]`, Pause Menu, or Wayfarer Shrine; left-side Attributes panel with live before/after stat previews and right-side SVG-connected 3-branch tree (*Way of the Blade* [Crimson], *Phantom Ghoststep* [Cobalt], *Iron Posture* [Antique Gold] — 12 active combat/passive techniques including crescent ink-blade waves, Mirage Afterimage decoys, Spirit Siphon, Phantom Execution crits, Mountain Resilience hyper-armor, and Earthshatter Counter) plus `150 Spirit Ink` full Respec.
- **3-Slot Save Persistence & JSON Backup (`SaveManager.js`, `TitleScreen.js`, `HUD.js`)**: Unified 3-slot `localStorage` saves (`inkblade_save_slot_1`..`3`) with automatic M10 migration into Slot 1, Title Screen Save Slot selector (Class, Level, Bosses `X/4`, Weapons `X/5`, timestamp, Delete, Export `.json`, Import `.json`), auto-save on shrine rest/boss kill/chest/upgrade/cultivation, and HUD `LV. X` badge, slim gold XP bar, and pulsing `[K] CULTIVATE` alert.

### M12: Refillable Ink Healing Gourd, Boss Talismans & Roaming Open-World Enemies ✅ Complete
- **Refillable Ink Healing Gourd (`Inventory.js`, `CombatSystem.js`, `HUD.js`, `AudioEngine.js`)**: Starts with `3` charges (upgradable to `6` at the Blacksmith using Gourd Dew from chests & first-time boss kills); press `[R]` / Gamepad `D-Pad Up` for a `0.55s` slow-walk sip with jade-water chime, emerald-gold ink swirl, and `38%+` Vitality-scaled Max HP recovery; refills at Wayfarer Shrine (`[E]`) with `GOURD REPLENISHED` toast and compact HUD gourd icon + pips.
- **4 Unique Boss Talismans & 2 Attunement Slots (`Talismans.js`, `BlacksmithUI.js`, `CombatSystem.js`)**: First-time kills of Kurogane (*Rain-Forged Seal*), Lady Vermilion (*Crimson Lotus Crest*), Master Zenkō (*Stone Hermit Bead*), and Kageyama (*Mirage Veil Fang*) award passive Talismans persisted per save slot, equippable up to 2 at once inside the Armory (`[I]` / Shrine `[E]`).
- **10 Roaming Open-World Ink Enemies (`RoamingEnemy.js`, `CombatSystem.js`, `Minimap.js`)**: Populated roads, bridges, bamboo paths, and mountain trails with **Ink Ashigaru Swordsmen** (Blue Flash lunges), **Shadow Ink Wolves** (flanking pounce beasts), and **Bamboo Ronin Guardians** (Red Flash sweeps), featuring floating world-space HP/posture bars, `MMB`/`Tab` Lock-On targeting, leash reset, XP + Spirit Ink rewards, Shrine respawn, and minimap dots.

### M13: Secret 5th Final Boss, Full-Screen Sumi-e World Map & New Game+ (`NG+`) ✅ Complete
- **Secret 5th Final Boss — Sovereign of the Unwritten Scroll (`BossRoster.js`, `Fighter.js`, `BossAI.js`, `CombatSystem.js`, `OpenWorld.js`)**: Ornate Ancient Ink Seal Altar north of the Wayfarer Shrine & Ink-Span Bridge that tracks regional seals (`X/4`) and ignites golden-crimson once all 4 regional bosses fall; summons a towering levitating Sovereign with Imperial Calligraphy Crown, floating halo, and Brush-Glaive across 3 phases (Phase 1 Brush-Blade Mastery, Phase 2 Astral Ink Tempest at `65% HP`, Phase 3 Unwritten Cataclysm with Gold & Crimson Eclipse sky at `30% HP`), also selectable in **Sparring Dojo**.
- **Full-Screen Sumi-e World Map, Shrine Fast Travel & Bestiary Chronicle (`WorldMapUI.js`, `InputManager.js`)**: Press `[M]` (or Gamepad `Select/View`) to view the full `260×260` rice-paper cartography map with live player/boss/chest/roaming markers, completion counters, one-click Shrine Fast Travel with ink-brush dissolve & Gourd refill, and Tab II Ink Chronicle Bestiary tracking kill counts, lore, and Blue/Red Flash counter tactics for all 5 bosses and 3 roaming archetypes.
- **New Game+ (`NG+`) Cycle Progression (`SaveManager.js`, `Inventory.js`, `TitleScreen.js`, `main.js`)**: Defeating the Sovereign marks the slot `COMPLETED` and unlocks `ASCEND TO NEW GAME+` at the Wayfarer Shrine & World Map; carries over Level, Attributes, Skill Tree, Weapons & `+0`–`+5` Upgrades, Gourd capacity, Talismans, and currencies while resetting all 4 regional bosses, Final Seal, and 7 chests with `+40% HP`, `+25% ATK`, `+30% Posture`, and boosted XP/Ink scaling per cycle.

### M14: Shadow Fight 2 Heroic Character Overhaul, 3 Murim Weapons, Overhauled Audio & Dojo Staging ✅ Complete
- **Heroic `1.22x` Sculpted Warrior Rig & Qi Meridians (`Fighter.js`, `ImpactVFX.js`)**: Muscular martial-arts proportions, expressive eyes & blinking/squinting brows, glowing Qi meridian veins, and spiraling Qi absorption energy motes.
- **Barehanded Mode (`[0]`) & 3 New Murim Weapons (`Inventory.js`, `CombatSystem.js`, `Fighter.js`)**: Barehanded Qinggong (`+22%` speed, higher leaps, Eight-Trigram Qi Palm Blast), Iron-Ribbed Folding Fan (`ironFan`), Xuan Iron Greatsword (`greatsword`), and Bladed Steel Umbrella (`steelUmbrella`).
- **Overhauled Weapon Audio & Pre-Fight Dojo Lobby (`AudioEngine.js`, `DojoLobbyUI.js`)**: Layered weapon-specific Foley/steel/cloth audio synthesis + optional `public/media/sfx/manifest.json` overrides, plus peaceful Pre-Fight Sparring Dojo Staging Lobby with Guided 6-Step Tutorial & Passive Practice Dummy.

### M15: `640×640` Multi-Elevation World Expansion, Solid Anti-Clipping, Cliff Climbing & Swimming ✅ Complete
- **`640×640` Rugged Open World (`OpenWorld.js`, `Minimap.js`, `WorldMapUI.js`, `BossRoster.js`, `RoamingEnemy.js`)**: Terraced mountain switchbacks, deepened Jade River Gorge, 3 swimmable reflection lakes, 4 stepped climbable cliff plateaus, 36 roaming patrols across 6 archetypes, and spatial-grid solid prop/building anti-clipping colliders.
- **Dedicated Traversal System (`TraversalSystem.js`, `HUD.js`)**: Steep cliff latching, `WASD` climbing with Sha-Chi drain, automatic Ledge-Mantle Vault, `Space` Wall-Jump kick-off, and buoyant River/Lake Swimming with `Shift` fast-swim dash, expanding concentric water-ripple rings, and shallow-bank exits.

### M16: Dodge-Roll Fix, Barehanded-First Progression, Integrated Kicking Arts, Spawn Sightline, Colorful Armor & Subfolder Soundtrack ✅ Complete
- **Rebuilt Dodge-Roll, Backflip & Sidestep (`AnimationCurves.js`, `Fighter.js`)**: Eliminated `body` quaternion slerp wrap-around and floor clipping with a clean center-of-mass somersault (`0 → 2π`), `y = sin(t * π) * 0.42` vertical arc, symmetrical tucked knees, smooth `22%` recovery blend, clean backward vault, and Leg-IK grounded sidestep weave.
- **Barehanded-First Progression & Integrated Kicking Martial Arts (`Inventory.js`, `InputManager.js`, `CombatSystem.js`, `Fighter.js`)**: Fresh save slots start unarmed in Barehanded Mode (`+22%` run/sprint speed) with *Twin Ink Blades* earned at the Shrine Cache or forged early at the Blacksmith; dedicated `[X]` / Gamepad `B` **4-Stage Martial Arts Kick Chain** (Low Shin Sweep → Rising Snap Kick → Spinning Roundhouse → Leaping Axe Heel Drop) usable Barehanded or seamlessly woven mid-combo with any weapon, emitting golden/crimson boot ribbon trails, plus *Bajiquan* Shoulder-Check & *Eight-Trigram Qi Palm*.
- **Unobstructed Spawn Camera Sightline (`OpenWorld.js`, `LockOnCamera.js`, `main.js`)**: Relocated the Wayfarer Pagoda beside the west courtyard edge and spawned the player on a sunlit southern terrace `(0, 44)` facing NE toward the Sakura Sanctuary, Torii gate, river bridge, and mountain vistas with zero camera obstruction.
- **Colorful *Shadow Fight 2*-Inspired Models & 4-Piece Armor Equipment (`ArmorCatalog.js`, `Fighter.js`, `Inventory.js`, `BlacksmithUI.js`, `SaveManager.js`)**: Multi-toned fabrics, embroidered trims, metallic armor plates, and 5 craftable/equippable 4-piece Murim armor sets (*Initiate Linen Gi*, *Azure Wind Silk Vestments*, *Crimson Iron Lamellar*, *Gilded Xuan-Iron Brigandine*, *Heavenly Demon Obsidian Raiment*) updating 3D character appearance & combat stats in real time per save slot.
- **Subfolder Soundtrack Architecture (`vite.config.js`, `FlowMediaManager.js`, `PauseMenu.js`, `index.html`)**: Automatic compile-time discovery of `public/media/scenic/`, `public/media/battle/`, and `public/media/bosses/` (with zero 404s and graceful fallback to root `.mp3` files), non-repeating scenic rotation across biomes & track ends, skirmish battle rotation, per-boss ID routing, and grouped Pause Menu Jukebox.

### M17: 10 Unique Bosses & 50 Unique Mob / Mythical Creature Variations ✅ Complete
- **10 Unique Open-World & Dojo Bosses (`BossRoster.js`, `Fighter.js`, `BossAI.js`, `OpenWorld.js`, `Talismans.js`, `FlowMediaManager.js`)**: Preserved the 5 core bosses (`kurogane`, `vermilion`, `zenko`, `kageyama`, `sovereign`) and added 5 distinct Murim & Mythical encounters — **Sword Saint Qingfeng** (`sword-saint`, orbiting Sword-Qi blades), **Scarlet Cleaver Baoshan** (`blood-warlord`, dual serrated cleavers), **Lady Yuehua** (`phantom-courtesan`, bladed parasol & iron fan + mirage dashes), **Tianlong** (`jade-dragon`, towering azure spirit-dragon rig with 6-segment undulating tail), and **Mo Tianxuan** (`heavenly-demon`, obsidian crown, crimson-violet sabre & Crimson Moon Phase 2) — each with a flat `>= 26m` arena, unique Boss Talisman drop, Sparring Dojo selector entry, and exact `public/media/bosses/<id>.mp3` soundtrack routing.
- **50 Unique Open-World Mob Variations Across 3 Families (`MobCatalog.js`, `RoamingEnemy.js`, `CombatSystem.js`)**: Built a data-driven catalog of **24 Murim Human Martial Artists**, **14 Wild Beasts**, and **12 Colorful Mythical Spirit Creatures** deployed across **58 safe dry world spawns** in the `640×640` 5-biome world, rendered via 7 colorful 3D rig types (`humanoid`, `brute`, `quadruped`, `avian`, `serpent`, `toad`, `spirit`) with full Smart Soft-Lock, Martial Kick, aerial plunge, and Shrine respawn integration.
- **60-Entry Bestiary Chronicle, Fast Travel & Dojo Filter (`WorldMapUI.js`, `DojoLobbyUI.js`, `TitleScreen.js`, `Minimap.js`)**: Added 5 new Fast Travel nodes, `BOSSES SLAIN X/10` progress tracking, filterable 60-entry Bestiary (`ALL (60)`, `BOSSES (10)`, `HUMANS (24)`, `BEASTS (14)`, `MYTHICAL (12)`) with live kill counts, and all 10 bosses/arenas plus representative Human/Beast/Mythical opponents in Sparring Dojo.

---

## Upcoming Milestones (Queued)

### M18: Murim Villages, 30 Interactive NPCs, Alchemy Pill Shops & Mounts ✅ Complete
- **Two Living Murim Safe-Zone Villages (`OpenWorld.js`, `Minimap.js`, `WorldMapUI.js`, `FlowMediaManager.js`)**: Constructed flat, obstacle-free safe settlements with solid building/stall colliders, Fast Travel icons, and village soundtrack routing (`scenic-7.mp3` fallback) — **Blossom-Creek Market Town** `(46, 78)` (teahouse, arched market stalls, stone well, forge, apothecary, stables) and **Cloud-Mist Ridge Outpost** `(-78, -54)` (stone-walled mountain inn, martial-arts practice yard, scroll pavilion, highland stables).
- **30 Unique NPC Models & Washi Service Cards (`VillageNPC.js`, `NPCInteractionUI.js`, `main.js`)**: Populated both villages with 30 distinct colorful Murim NPCs (Village Elders, Master Blacksmiths, Alchemists, Stablemasters, Inn/Teahouse Keepers, Merchants, Scholars, Guards, Herbalists & Townsfolk) with idle breathing, head tracking, regional lore/rumors, repeatable **Villager Bounties**, and direct Blacksmith/Alchemist/Stable/Inn services via `[E]`.
- **Alchemist Shop & 5 Classic Murim Enhancement Pills (`PillCatalog.js`, `Inventory.js`, `CombatSystem.js`, `TraversalSystem.js`, `HUD.js`)**: Cycle pills with `[Z]` and consume with `[C]` — **Qi-Gathering Pill (*Juqi Dan*)**, **Body-Tempering Pill (*Cui-Ti Dan*)**, **Crimson Fury Pill (*Xue-Sha Dan*)**, **Gale-Step Qinggong Pill (*Qingfeng Dan*)**, and rare permanent **Nine-Heavens Marrow Elixir (*Jiu-Tian Sui*)** — with live HUD pouch count & buff timer chips beside the Healing Gourd.
- **Rideable Mounts & Stablemaster System (`MountSystem.js`, `Inventory.js`, `HUD.js`, `main.js`)**: Added 4 purchasable articulated Murim mounts — **Ferghana Ink-Steed**, **Crimson-Mane Battle Charger** (gallop trample), **Jade-Antler Spirit Stag** (water-skimming trot & high leap), and **Obsidian Cloud-Qilin** (double-jump air-dash) — summoned/dismissed via `[G]` / Gamepad `D-Pad Down` with **Mounted Cavalry Slash / Dismount Leap Strike** on attack.

### M19: Core Combat & Traversal Polish, Weapon Grips, Tactical Mob AI, ID3 Now-Playing HUD, Dojo Showcase Camera, Stat Rebalance & 32-Building Village Expansion ✅ Complete
- **Finite Climbing & Grounded Dodge-Roll (`TraversalSystem.js`, `AnimationCurves.js`, `Fighter.js`)**: Eliminated endless sky-wall climbing via strict `activeClimbTarget` `topY` clamping, horizontal footprint checks, low-prop (`< 1.35m`) climb rejection, and auto-mantle at ledges; rebuilt forward dodge-roll so center of mass drops low (`0.92m -> 0.42m`) cleanly tangent to terrain with zero midair floating.
- **Natural Weapon Grips, Two-Handed IK & Stances (`Fighter.js`, `StancePoses.js`)**: Recalibrated palm-socket weapon mounts, added `secondaryGrip` anchors + analytic 2-bone left-arm IK (`_solveTwoHandedOffhandIK`) for Odachi, Greatsword, Lotus Spear & Iron Staff, refined Iron Fan / Bladed Umbrella handling, and grounded all 9 combat ready stances.
- **Tactical Mob AI (`RoamingEnemy.js`, `CombatSystem.js`, `main.js`)**: Added pack angular flanking & separation, active humanoid guarding against light-attack spam (broken by Heavy/Kick), post-combo evasive backsteps/sidesteps, and player whiff punishes.
- **Embedded ID3 MP3 Parser & Top "Now Playing" HUD (`FlowMediaManager.js`, `HUD.js`, `index.html`, `styles.css`)**: Built a pure-JS ID3v2 (`TIT2`/`TT2`) + ID3v1 binary metadata reader displaying real embedded song titles in a sleek top-center sumi-e HUD pill and the Pause Jukebox.
- **Dojo Boss-Showcase Camera (`LockOnCamera.js`, `DojoLobbyUI.js`, `main.js`)**: Added dedicated `setDojoShowcaseView` side-by-side face-off framing keeping both player and selected opponent clearly visible whenever configuring the Dojo Lobby.
- **Balanced Combat, Functional Attributes & Custom SVG Weapon Icons (`ProgressionSystem.js`, `Inventory.js`, `CombatSystem.js`, `BossRoster.js`, `MobCatalog.js`, `SkillTreeUI.js`, `BlacksmithUI.js`, `HUD.js`)**: Rebalanced base player HP (`220`) / Sha-Chi (`120`) and enemy/boss curves, wired Vitality/Strength/Agility/Spirit directly into combat/speed/i-frames/gourd scaling with live `%` readouts, and rendered custom SVG weapon icons + full stat profiles (`ATK`, `SPD`, `POSTURE`, `RANGE`, `CRIT`, `SCALE`).
- **32-Building Murim Village Expansion (`OpenWorld.js`)**: Expanded *Blossom-Creek Market Town* (**17 buildings**) and *Cloud-Mist Ridge Outpost* (**15 buildings**) to **32 distinct architectural buildings** with flat terrain, solid anti-clipping colliders, and `38m` safe zones.

### M20: The Three Great Murim Faction Strongholds, ~300 GPU-Instanced Sect Disciples, Sect Hierarchies & Faction Standing System ✅ Complete
- **Three Architectural Murim Faction Strongholds (`OpenWorld.js`, `Minimap.js`, `WorldMapUI.js`, `MobCatalog.js`)**: Constructed the **Heavenly Demon Cult Grand Castle — *Nine-Nether Obsidian Citadel*** `(-188, -168)` (Demon Gatehouse, Crimson Torch Causeway, Outer Disciples' Quarters & Martial Courtyard, 2-story Inner Elder & Guardian Quarters, 3-tier Grand Heavenly Demon Throne Hall), the **Orthodox Alliance Sky Citadel — *Ten-Thousand-Sword White-Jade Pavilion*** `(168, -164)` (White-Jade Ascent, Righteous Archway, Outer/Inner Quarters, Meditation Pavilions, Hall of Righteousness), and the **Unorthodox Alliance Crimson Fortress — *Black-Iron Ravine Stronghold*** `(168, 162)` (Spiked Iron Palisade Gate, Raider Quarters, Outlaw Tavern, Sunken Brawl Pits, Blood-Blade Warlord's Keep) — all with solid anti-clipping colliders, obstacle-free `>= 26m` central boss combat floors, and Fast Travel stronghold gate nodes.
- **300 Sect Members (~100 per Faction) & Dynamic Crowd-to-Combat (`FactionCrowdSystem.js`, `main.js`)**: Batched `291` GPU-instanced disciples across only `5` `THREE.InstancedMesh` draw calls (`55` Outer Disciples, `32` Inner Core Disciples, `10` Elders & Palace Guardians per stronghold) plus `9` sculpted Named Interactive `[E]` Sect Lieutenants/Envoys (`3` per faction), featuring synchronized courtyard martial-arts katas, proximity gaze orientation, and smooth dynamic crowd-to-combat promotion (up to `6` simultaneous active `RoamingEnemy` fighters) when Hostile or provoked.
- **Faction Standing, Directives, Quartermaster Rewards & Stronghold Soundtrack Routing (`FactionSystem.js`, `FactionUI.js`, `SaveManager.js`, `PauseMenu.js`, `WorldMapUI.js`, `FlowMediaManager.js`)**: Added per-save-slot standing (`Hostile`, `Wary`, `Neutral`, `Respected`, `Honored Champion`), Tribute pacification, 9 repeatable Sect Directives, rank-gated Quartermaster Rewards (pill bundles, forging caches, Gourd Dew, and Faction Signet Talismans), a *washi* rice-paper **Murim Factions & Sect Hierarchy Modal**, and dynamic stronghold soundtrack routing (`scenic-8..10.mp3`, `battle-8..10.mp3`) with graceful pool fallback.

### M21: `1000×1000` Open-World Expansion, Bamboo Broken-Hut Regressor Start & Natural Forkroads, Player-Height High-Detail NPCs/Mobs, Towering Bosses & Tactical Boss AI ✅ Complete
- **`1000×1000` Multi-Biome Expansion & Natural Forkroads (`OpenWorld.js`, `BossRoster.js`, `MobCatalog.js`, `Inventory.js`, `Minimap.js`, `WorldMapUI.js`)**: Expanded the realm to `1000×1000` (`WORLD_BOUND = 468`) with broader winding valleys, stepped foothills, twin reflection lakes, and 8 polyline natural dirt/stone forkroads & pilgrimage highways rendered cleanly on both the terrain and rescaled Minimap/World Map.
- **Dense Bamboo Forest Broken-Hut Regressor Start (`OpenWorld.js`, `main.js`, `index.html`, `styles.css`)**: Relocated the player's opening spawn into a secluded SW Bamboo Forest Clearing `(-240, 255)` outside a weathered broken bamboo-and-timber hut (tilted thatched roof beams, cracked walls, glowing stone hearth, broken bamboo fence, 115 swaying bamboo stalks) with a **Natural Forkroad Signpost** at `(-216, 232)` leading Left/NE to *Blossom-Creek Market Town* and Right/East to *Sakura Mirror Lake & Wayfarer Shrine*, framed with a Barehanded Murim Regressor narrative.
- **Player-Height, High-Detail NPCs, Mobs & Sect Disciples (`VillageNPC.js`, `RoamingEnemy.js`, `FactionCrowdSystem.js`)**: Scaled adult Village NPCs, Humanoid Mobs, and 300 Faction Disciples to heroic player height (`1.20x–1.26x`, Brutes `1.46x–1.58x`) and upgraded their 3D anatomy with sculpted V-tapered *haori* jackets, flared *hakama* trousers, deltoid pauldrons, forearm bracers, layered *obi* tassels, expressive eyes/brows, and Fresnel ink-rim shading.
- **Towering Bosses & Tactical Boss Dodge/Block AI (`BossRoster.js`, `Fighter.js`, `BossAI.js`, `CombatSystem.js`)**: Scaled human grandmaster bosses to `1.38x–1.56x` and mythical/sovereign bosses (*Tianlong* `2.08x`, *Ink Sovereign* `2.15x`) with expanded arena clearances and hitbox reach; upgraded `BossAI.js` & `CombatSystem.js` with active guarding & spark-emitting **Boss Deflect** against light-attack spam (breakable via Heavy/Kick), acrobatic **Backflips / Sidesteps / Mirage Shadow-Steps** against heavy windups with immediate counter-lunges, and dynamic whiff-punishing spacing.

---

## Upcoming Milestones (Queued)

- **M22**: Icon-First "Gamey" UI Overhaul & 5 Varied Chest Designs
- **M23**: Secret Martial Manuals & Cultivation Realm Breakthroughs
- **M24**: Regressor Chronicle Quests & Dynamic World Events
- **M25**: Day/Night Weather, Boss Intro Cinematics, Photo Mode & Portfolio Handoff

---

## Upcoming Milestones (Queued)

### M20: The Three Great Murim Faction Castles — Heavenly Demon, Orthodox & Unorthodox (Planned)
- Construct three monumental fortified strongholds — **Heavenly Demon Grand Castle & Quarters**, **Orthodox Sky Citadel**, and **Unorthodox Crimson Fortress** — each garrisoned by **~100 GPU-instanced sect disciples**, elite hall masters, and supreme **Faction Leader** encounters.
