# Coral Classroom

Coral Classroom is a 3D Korean and Spanish language-learning adventure board game powered by **FSRS-6** spaced repetition. Explore **8 handcrafted 3D islands** alongside **Shelly** the sea turtle (by day), **Lumi** the starlight anglerfish (by night), and **Kiko** the crab companion, with frictionless zero-PIN access and offline-first iPad / iPhone XS support.

## Core Features & World Systems

- **8 3D Islands**: Coral Cove (home reef), Harbor Town (`항구 마을`), Story Lagoon (`이야기 석호`), Echo Caves (`메아리 동굴`), Pattern Pier (`문장 부두`), Bottle Beach (`유리병 해변`), The Lighthouse (`등대`), and Captain's Deck (`선장실`). All 8 islands are unlocked by default.
- **Universal Tap-Any-Word Lookup (`WorldWords`)**: Tap any Korean word across dialogues, newspapers, stories, and 3D signboards to hear pronunciation, inspect its root/base form, and save it straight to **My Words** and FSRS-6 review.
- **Living 3D Signboards (`WorldSigns`)**: Island signboards evolve visually from English to Korean (`Stage 0 → 1 → 2`) as FSRS-6 retrievability grows.
- **Harbor Town (3 Tiers)**: Branching conversations across 8 venues (`cafe`, `restaurant`, `shop`, `taxi`, `subway`, `hotel`, `pharmacy`, `friend`) including Visit 1, Visit 2 (*Regular visit*), and Visit 3 (*Unexpected Twist*), optional `🎙️` Speak-to-Order, beginner slip diagnosis, and live 3D resident reactions.
- **Errands, Friendship Hearts & Cove Customizer**: 10 cross-island Korean errands, 6 branching 3♥ heart stories, 5♥ casual speech (`말 놓을까요?`) unlocks, and a Wardrobe & Cove Studio featuring **15 Blender 4.3.2 crafted `.glb` hats, keepsakes, and world props** (`game/assets/models/props/`).
- **Connected-Speech Dojo & Graded Readers**: Echo Caves connected-speech drills (liaison, nasalization, tensification), 16 Story Lagoon Graded Readers with folklore & reef adventures, ~40 Pattern Pier A2–B1 patterns, and 12 real-world Korean simulators (menus, signs, KakaoTalk-style chats).
- **Reef Daily Newspaper, Lantern Festival & Reef Radio**: Locally generated Korean daily digest (`산호 신문`), 5-chapter Coral Lantern Festival (`등불 축제`) with 3D floating word lanterns, multi-voice Korean cast, Reef Radio, and a zero-cloud Local Korean Content Importer.
- **Reef Mastery Atlas & Safe Backup**: 5-skill FSRS-6 mastery dashboard, Smart Sea Chart due badges, Offline Island Pack caching (`sw.js`), and safe JSON backup/restore (`cc-backup-v1`).

## Quick Start

1. **Build `game/index.html` from `game/src/`**:
   ```bash
   cd game
   python3 tools/build.py
   python3 tools/build.py --check
   ```
2. **Run a local playtest server**:
   ```bash
   cd game
   python3 -m http.server 8821 --bind 127.0.0.1
   ```
   Open `http://127.0.0.1:8821/index.html` in your browser (or add to Home Screen in Safari on iPad / iPhone XS for offline PWA play).

## Verification & Checks

Run from `game/`:

```bash
python3 tools/build.py --check
node tools/check/contracts_audit_test.js
node tools/check/cross_device_qa_test.js
node tools/check/test_travel.js
node tools/check/encounter_quality_test.js
node tools/check/qblock_visual_test.js
node tools/check/region_scenery_geometry_test.js
node tools/check/region_people_bounds_test.js
node tools/check/security_hardening_test.js
node tools/check/jamboree_systems_test.js
node tools/check/milestone1_test.js
node tools/check/milestone2_test.js
node tools/check/milestone3_test.js
node tools/check/milestone4_test.js
node tools/check/checkpoint_b_test.js
node tools/check/checkpoint_c_test.js
node tools/check/checkpoint_d_test.js
python3 tools/check/soundtrack_verify.py --baseline-ok
```

## Documentation

- [AGENTS.md](AGENTS.md) — Product invariants, UX/spatial realism rules, iPhone XS performance budgets, and build/test commands.
- [game/README.md](game/README.md) — App files, iPad/iPhone setup, offline PWA behavior, and asset pipeline.
- [game/ARCHITECTURE.md](game/ARCHITECTURE.md) — Source module organization and build layout.
- [game/CHANGELOG.md](game/CHANGELOG.md) — Release history.
