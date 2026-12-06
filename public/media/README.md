# InkBlade — Google Flow Static Media Assets

Drop optional **Google Flow**-generated video and audio exports into this directory (`public/media/`) to enhance the duel intro and soundtrack. No code changes are required — `FlowMediaManager` automatically detects these files at startup and falls back gracefully when they are absent.

## Supported Files

| Filename | Purpose | Recommended Format & Specs |
| :--- | :--- | :--- |
| `boss-intro.mp4` | Full-screen boss intro cutscene before entering the 3D arena (skippable via `Space` / `Esc`) | **1080p (`1920×1080`)**, H.264 `.mp4`, **4–6 seconds**, 30fps or 60fps |
| `boss-theme.mp3` | Looping Wuxia percussion/string duel soundtrack (shifts intensity in Phase 2, synced with `M` mute toggle) | **Stereo `.mp3`** (192–320 kbps), seamless loop |

## Fallback Behavior
- If `boss-intro.mp4` is not present, InkBlade automatically plays a **3.6-second procedural 3D camera sweep** orbiting the rain-soaked courtyard with a calligraphy title slam (`INKBLADE` / `KUROGANE, THE RAIN-FORGED`).
- If `boss-theme.mp3` is not present, InkBlade runs a **procedural Web Audio taiko/percussion pulse** that intensifies automatically in Phase 2.
