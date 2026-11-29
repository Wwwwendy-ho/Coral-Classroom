# Coral Classroom — Agent Guidelines (Single Source of Truth)

## Product & Learning Invariants
- **Language learning stays front and center**: Never regress Korean/Spanish flashcards, FSRS scheduling, listening/speaking/reading/writing encounters, or region activities.
- **Frictionless access**: Zero parent passwords (`reefNoPin`), all 8 islands unlocked by default, and preserve Wendy's profile & saves.
- **Natural copy & semantic icons**: Use natural phrasing (`"Visit the cafe"`, `"Meet the cafe owner"`) and semantic activity icons on 3D tiles and maps (never numbered `1, 2, 3` tiles).

## UX Organization & Space Efficiency
- Keep UI and UX organized, scannable, and space-efficient across Desktop (`1440×900`), Tablet (`768×1024` / `1024×768`), and iPhone XS (`375×812` portrait & `812×375` landscape).
- Never force the user to scroll to view a small set of items or controls (for example, 1–6 shop goods, menu options, or action buttons). Fit the entire set cleanly within the visible panel or viewport using compact headers, logical grouping, and responsive multi-column grids rather than tall single-column stacks.
- Reserve scrolling for genuinely long lists or prose; verify that compact modals and overlays have zero vertical overflow (`scrollHeight <= clientHeight`) and zero HUD/button overlap on desktop, tablet, and mobile viewports.

## Anatomical, Biological & Spatial Realism
- Always apply anatomical, biological, and spatial common sense when designing characters, rigs, animations, props, and character-map interactions.
- Held props must sit physically inside and be gripped by the character's claw, fin, tentacle, or hand and be skin-weighted to that limb's bone — never floating in mid-air near a limb.
- Grounded creatures must rest solidly on surfaces (no hovering limbs or floor sinking); swimmers must float naturally in water; joints must bend only where biologically plausible without distorting unrelated torso, shell, or clothing meshes.
- Characters, stalls, and scenery props must never clip through each other or obstruct the encounter camera's sightline.
- All main characters (Shelly, Lumi, and residents) use authored rigged Blender 4.3.2 GLBs (`M=1 P=1 MAT=1`, `EyeL`/`EyeR` tracking, expressive skeletal motion beyond simple bouncing). Always inspect rendered/in-game screenshots visually before finishing art work.

## Mobile Performance Budgets (iPhone XS Target)
- Handheld Apple devices (especially **iPhone XS**, `375×812`, `DPR=3`) are the primary performance floor:
  - Keep draw calls `<= 90` on Coral Cove and `<= 65` on all 7 regional boards on touch/mobile (`R3.q >= 2`).
  - Merge static outskirts and scenery cleanly via `reef3dMerge`, avoid forced live `shadowMap` passes on baked mobile boards (`q >= 2`), and keep hero/resident board LODs compact (`crafted-shelly-view.glb`, `crafted-lumi-view.glb`, `< 650 KB`).

## Build & Canonical Verification Commands (run from `game/`)
```bash
python tools/build.py
python tools/build.py --check
node tools/check/cross_device_qa_test.js
node tools/check/region_scenery_geometry_test.js
node tools/check/security_hardening_test.js
node tools/check/jamboree_systems_test.js
node tools/check/encounter_quality_test.js
node tools/check/qblock_visual_test.js
python tools/check/soundtrack_verify.py --baseline-ok
```
- Local Blender 4.3.2 (one build at a time): `C:\Users\m1lfslay3r6000\.gemini\antigravity\scratch\blender43\blender-4.3.2-windows-x64\blender.exe`
- Archived historical handoffs & old rubric-loop docs live in `docs/archive/` for reference only — do not treat them as active rules.
