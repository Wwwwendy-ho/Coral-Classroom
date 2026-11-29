#!/usr/bin/env python3
"""Reproducible offline script to generate/verify the Coral Classroom cast audio manifest
and optionally synthesize MP3 lines when an offline TTS backend is present.

Usage:
  python tools/build_voice_cast.py            # write/update assets/audio/cast/manifest.json
  python tools/build_voice_cast.py --check    # verify manifest.json validity & 17 cast profiles
  python tools/build_voice_cast.py --synthesize  # also synthesize MP3s if a TTS backend exists
"""

import argparse
import hashlib
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_MANIFEST = ROOT / "assets" / "audio" / "cast" / "manifest.json"

CAST_PROFILES = [
    {"id": "shelly", "name": "Shelly", "pitch": 1.06, "rate": 0.90, "timbre": "warm-alto", "clipBase": "assets/audio/cast/shelly/"},
    {"id": "lumi", "name": "Lumi", "pitch": 1.18, "rate": 0.96, "timbre": "bright-soprano", "clipBase": "assets/audio/cast/lumi/"},
    {"id": "cafe-seahorse", "name": "Cafe Seahorse", "pitch": 1.04, "rate": 0.88, "timbre": "gentle-tenor", "clipBase": "assets/audio/cast/cafe-seahorse/"},
    {"id": "restaurant-otter", "name": "Restaurant Otter", "pitch": 0.96, "rate": 0.94, "timbre": "lively-baritone", "clipBase": "assets/audio/cast/restaurant-otter/"},
    {"id": "shop-octopus", "name": "Shop Octopus", "pitch": 0.92, "rate": 1.00, "timbre": "brisk-alto", "clipBase": "assets/audio/cast/shop-octopus/"},
    {"id": "taxi-squid", "name": "Taxi Squid", "pitch": 0.86, "rate": 0.95, "timbre": "steady-baritone", "clipBase": "assets/audio/cast/taxi-squid/"},
    {"id": "subway-ray", "name": "Subway Ray", "pitch": 0.90, "rate": 0.86, "timbre": "calm-announcer", "clipBase": "assets/audio/cast/subway-ray/"},
    {"id": "hotel-whale", "name": "Hotel Whale", "pitch": 0.78, "rate": 0.82, "timbre": "deep-bass", "clipBase": "assets/audio/cast/hotel-whale/"},
    {"id": "pharmacy-shrimp", "name": "Pharmacy Shrimp", "pitch": 1.12, "rate": 0.85, "timbre": "clear-mezzo", "clipBase": "assets/audio/cast/pharmacy-shrimp/"},
    {"id": "friend-seal", "name": "Friend Seal", "pitch": 1.14, "rate": 0.98, "timbre": "playful-tenor", "clipBase": "assets/audio/cast/friend-seal/"},
    {"id": "bok", "name": "Bok", "pitch": 0.88, "rate": 0.92, "timbre": "rhythmic-story", "clipBase": "assets/audio/cast/bok/"},
    {"id": "mira", "name": "Mira", "pitch": 1.02, "rate": 0.87, "timbre": "melodic-mentor", "clipBase": "assets/audio/cast/mira/"},
    {"id": "echo", "name": "Echo", "pitch": 0.94, "rate": 0.84, "timbre": "resonant-cavern", "clipBase": "assets/audio/cast/echo/"},
    {"id": "pip", "name": "Pip", "pitch": 1.24, "rate": 1.04, "timbre": "bubbly-treble", "clipBase": "assets/audio/cast/pip/"},
    {"id": "jisu", "name": "Jisu", "pitch": 1.08, "rate": 0.91, "timbre": "articulate-alto", "clipBase": "assets/audio/cast/jisu/"},
    {"id": "hana", "name": "Hana", "pitch": 1.10, "rate": 0.86, "timbre": "patient-soprano", "clipBase": "assets/audio/cast/hana/"},
    {"id": "captain-bay", "name": "Captain Bay", "pitch": 0.80, "rate": 0.89, "timbre": "seasoned-bass", "clipBase": "assets/audio/cast/captain-bay/"},
]

CORE_PHRASES = [
    ("shelly", "안녕하세요", "Hello"),
    ("shelly", "감사합니다", "Thank you"),
    ("lumi", "천천히 말해 주세요", "Please speak slowly"),
    ("lumi", "다시 한 번 말해 주세요", "Please say it one more time"),
    ("cafe-seahorse", "어서 오세요. 뭐 드릴까요", "Welcome. What can I get you?"),
    ("cafe-seahorse", "아이스 아메리카노 한 잔 주세요", "One iced americano, please."),
    ("restaurant-otter", "어서 오세요. 몇 분이세요", "Welcome. How many are you?"),
    ("restaurant-otter", "비빔밥 하나 주세요", "One bibimbap, please."),
    ("shop-octopus", "이거 얼마예요", "How much is this?"),
    ("taxi-squid", "여기까지 가 주세요", "Please take me here."),
    ("subway-ray", "이 열차는 어디로 가요", "Where does this train go?"),
    ("hotel-whale", "체크인하고 싶어요", "I would like to check in."),
    ("pharmacy-shrimp", "감기약 있어요", "Do you have cold medicine?"),
    ("friend-seal", "오늘 시간 있어요", "Do you have time today?"),
    ("bok", "옛날 옛적에 바닷속에", "Once upon a time under the sea"),
    ("mira", "오늘도 잘했어요", "You did great today too."),
    ("echo", "잘 들어 보세요", "Listen carefully."),
    ("pip", "빨리 가요", "Let's go quickly!"),
    ("jisu", "이쪽으로 오세요", "Please come this way."),
    ("hana", "함께 연습해 봐요", "Let's practice together."),
    ("captain-bay", "항해를 시작해 볼까요", "Shall we set sail?"),
]


def clip_filename(resident_id: str, ko: str) -> str:
    digest = hashlib.sha1(f"{resident_id}|{ko}".encode("utf-8")).hexdigest()[:10]
    return f"{digest}.mp3"


def detect_tts_backend():
    for mod in ("edge_tts", "gtts", "pyttsx3"):
        try:
            __import__(mod)
            return mod
        except ImportError:
            continue
    return None


def build_manifest(synthesize: bool = False, out_dir: Path = DEFAULT_MANIFEST.parent) -> dict:
    backend = detect_tts_backend() if synthesize else None
    if synthesize and not backend:
        print("Note: no offline TTS backend (edge_tts/gtts/pyttsx3) installed; writing manifest without MP3 synthesis.")

    cast_map = {p["id"]: dict(p) for p in CAST_PROFILES}
    clips = {}

    for resident_id, ko, en in CORE_PHRASES:
        fname = clip_filename(resident_id, ko)
        rel_path = f"{resident_id}/{fname}"
        abs_path = out_dir / rel_path
        synthesized = abs_path.exists() and abs_path.stat().st_size > 0

        if synthesize and backend and not synthesized:
            abs_path.parent.mkdir(parents=True, exist_ok=True)
            if backend == "gtts":
                from gtts import gTTS  # type: ignore
                gTTS(text=ko, lang="ko").save(str(abs_path))
                synthesized = abs_path.exists() and abs_path.stat().st_size > 0

        clips[f"{resident_id}|{ko}"] = {
            "residentId": resident_id,
            "ko": ko,
            "en": en,
            "file": fname,
            "url": f"assets/audio/cast/{rel_path}",
            "synthesized": bool(synthesized),
        }

    return {
        "version": 1,
        "generatedBy": "tools/build_voice_cast.py",
        "offlinePack": True,
        "clipBase": "assets/audio/cast/",
        "castCount": len(CAST_PROFILES),
        "cast": cast_map,
        "clips": clips,
    }


def verify_manifest(path: Path) -> list:
    errors = []
    if not path.exists():
        return [f"Missing manifest: {path}"]
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:
        return [f"Invalid JSON in {path}: {exc}"]

    if not isinstance(data, dict):
        return ["Manifest root must be a JSON object"]

    cast = data.get("cast")
    if not isinstance(cast, dict):
        errors.append("Manifest 'cast' must be an object")
    else:
        expected_ids = [p["id"] for p in CAST_PROFILES]
        missing = [cid for cid in expected_ids if cid not in cast]
        if missing:
            errors.append(f"Missing cast profiles: {missing}")
        if len(cast) != 17:
            errors.append(f"Expected 17 cast profiles, found {len(cast)}")
        for cid, prof in cast.items():
            for field in ("id", "name", "pitch", "rate", "timbre", "clipBase"):
                if field not in prof:
                    errors.append(f"Cast '{cid}' missing field '{field}'")

    clips = data.get("clips")
    if not isinstance(clips, dict) or not clips:
        errors.append("Manifest 'clips' must be a non-empty object")
    else:
        for key, entry in clips.items():
            for field in ("residentId", "ko", "en", "file", "url"):
                if field not in entry:
                    errors.append(f"Clip '{key}' missing field '{field}'")

    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description="Build or verify Coral Classroom voice cast manifest.")
    parser.add_argument("--check", action="store_true", help="Verify manifest.json without modifying it")
    parser.add_argument("--synthesize", action="store_true", help="Synthesize MP3 lines if a TTS backend is installed")
    parser.add_argument("--out", type=Path, default=DEFAULT_MANIFEST, help="Output manifest.json path")
    args = parser.parse_args()

    if args.check:
        errors = verify_manifest(args.out)
        if errors:
            for err in errors:
                print(f"ERROR: {err}", file=sys.stderr)
            return 1
        print(f"Verified {args.out}: 17 cast profiles and valid core clip manifest.")
        return 0

    args.out.parent.mkdir(parents=True, exist_ok=True)
    manifest = build_manifest(synthesize=args.synthesize, out_dir=args.out.parent)
    args.out.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    errors = verify_manifest(args.out)
    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1
    print(f"Wrote {args.out} ({manifest['castCount']} cast profiles, {len(manifest['clips'])} core phrases).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
