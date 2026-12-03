# AURA Drive — Asset manifest (Portfolio V2)

- **Published demo:** https://aura-drive-showroom.vercel.app/
- **Prepared:** 2026-12-03
- **Folder:** `src/assets/portfolio-v2/aura-drive/` — follows the existing convention of keeping media
  under `src/assets/` (bundled and fingerprinted by Vite), with one folder per project.

## How the assets were produced

The live demo could not be captured from the agent environment: the cloud browser has no WebGL, so the
3D scene does not render there, and the sandbox cannot reach vercel.app or install the app's
dependencies. All seven assets were therefore taken from Ricardo's existing screen recordings of the
published demo (`src/assets/videos/AURA-video-projects.mp4`, `Aura-exteriortocockpit-video.mp4`,
`Aura-drivemodes-video.mp4`, 1920×1080, 23.976 fps). They show real interactions from the demo;
nothing was drawn, composited or altered. The source recordings were not modified.

Vehicle data shown in the interfaces (speed, battery, range, media, phone) is simulated by the demo.
AURA Drive is an independent experimental concept, not affiliated with Peugeot.

## Screenshots

| File | Resolution | Format | Source (time) | What it demonstrates |
| --- | --- | --- | --- | --- |
| `01-vehicle-exterior.png` | 1920×1080 | PNG | AURA-video-projects (0.25 s) | Three-quarter exterior view of the 3D model in the showroom, with the “Open Door” hotspot. The car fills roughly a third of the frame, as framed in the recording. |
| `02-vehicle-entry.png` | 1920×1080 | PNG | AURA-video-projects (1.75 s) | Driver-side door open with the headlight welcome, the “Close Door” hotspot and the “Enter Vehicle” hotspot under the cursor. |
| `03-hmi-cockpit.png` | 1920×1080 | PNG | Aura-exteriortocockpit-video (16.8 s) | Cockpit view after start-up: instrument cluster, HUD speed and the center display home grid on the model's physical screens, with “Enter UI View” and “Exit Vehicle”. |
| `04-digital-cluster.png` | 960×540 | PNG | Aura-exteriortocockpit-video (9.5 s), native-resolution crop | Instrument cluster in UI view: drive mode, battery, speed, range, time and outside temperature (simulated values). |
| `05-center-display.png` | 1280×720 | PNG | Aura-exteriortocockpit-video (13.6 s), native-resolution crop | Center display — Media screen (“Now playing”, Bluetooth connection) with the persistent navigation bar. Sample content. |
| `06-drive-modes.png` | 1920×1080 | PNG | Aura-drivemodes-video (13.0 s) | Drive Modes screen with Comfort, Sport and Eco listed, Sport selected, and the cabin ambient light and cluster accent in the Sport color. |

Crops were taken at native resolution (no upscaling).

## Video

| File | Resolution | Format | Duration | Size |
| --- | --- | --- | --- | --- |
| `aura-drive-walkthrough.mp4` | 1920×1080 | MP4 · H.264 · no audio · faststart | 45.1 s | 3.1 MB |

Sequence (edited from the three recordings, joined with 0.4 s cross-fades):

1. 0–18 s — Exterior and 3D model, door opening, “Enter Vehicle”, camera move inside, start-up sequence (offline → initializing → ready → welcome), cockpit home. *(AURA-video-projects, 0–18.3 s)*
2. 18–25 s — UI view: home grid, Climate and Navigation screens, back to the cockpit. *(Aura-exteriortocockpit-video, 10.0–17.2 s)*
3. 25–45 s — Center display home → Drive Modes: Comfort, Sport and Eco with the matching cabin light, then exit UI view. *(Aura-drivemodes-video, 0–20.4 s)*

Note: the drive mode active at the start of each recording differs, so the cabin color changes between
segments 1, 2 and 3.

## Verification

All seven files exist, open correctly and were checked visually (frames and a contact sheet of the video).
