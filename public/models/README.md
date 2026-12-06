# InkBlade — Optional Mixamo `.glb` Character & Animation Pipeline

Drop optional rigged `.glb` models into `public/models/` to automatically replace the procedural articulated fighters with Mixamo humanoid characters and skeletal animations. No code changes are required — `ModelLoader.js` probes for these files at startup and silently falls back to the procedural rigs when absent.

## Supported Files

| Filename | Replaces |
| :--- | :--- |
| `public/models/player.glb` | Player ("InkBlade") |
| `public/models/boss.glb` | Boss ("Kurogane, The Rain-Forged") |

## How to Prepare a Mixamo `.glb` (Free, 5 Minutes)

1. Go to [Mixamo](https://www.mixamo.com/) and choose a free character (e.g., samurai, ronin, or ninja).
2. Download the **T-Pose** character (`FBX Binary`, **With Skin**).
3. Download free sword animations (`FBX Binary`, **Without Skin**) such as *Sword And Shield Idle*, *Sword Run*, *Roll*, *Sword Slash*, *Great Sword Slash*, *Sword Block*, *Impact*, *Kneeling / Stunned*, and *Death*.
4. In **Blender** (free):
   - Import the T-Pose `.fbx`, then import each animation `.fbx` and push each Action onto the character's **NLA Tracks** (Action Editor).
   - Name your animation clips using any of the keywords below (case-insensitive substring match):
     - `idle` (idle / breathing stance)
     - `move` (run / walk)
     - `dodge` (roll / dash)
     - `light` (light sword slash)
     - `heavy` (heavy cleave)
     - `guard` (block / parry stance)
     - `hitstun` (hit recoil)
     - `stagger` (kneel / posture broken)
     - `death` (defeated)
   - Export via **File → Export → glTF 2.0 (`.glb`)** with **Animations** enabled.
5. Place the exported file at `public/models/player.glb` and/or `public/models/boss.glb` and reload the page.

## Weapon & Trail Attachment
- `ModelLoader.js` automatically locates `mixamorigRightHand` (or `RightHand` / `hand_r`) and reparents the fighter's blade mesh and 3D GLSL sword trail anchors directly onto the hand bone.
