#!/usr/bin/env python3
"""Analyzer & lossless splitter for game/src/js/reef3d/region-scenery.js.

Identifies the shared prelude, each of the 7 per-region builder functions
(town, lagoon, caves, patterns, beach, light, captain), and the postlude/vistas.
Default --dry-run prints a breakdown and proves 100% byte-for-byte round-trip fidelity
without modifying any files.
"""
import argparse
import re
import sys
from pathlib import Path

GAME_DIR = Path(__file__).resolve().parents[1]
TARGET = GAME_DIR / "src" / "js" / "reef3d" / "region-scenery.js"
OUT_DIR = GAME_DIR / "src" / "js" / "reef3d" / "regions"

REGION_ORDER = ["town", "lagoon", "caves", "patterns", "beach", "light", "captain"]
FN_RE = re.compile(r"^    function (town|lagoon|caves|patterns|beach|light|captain)\(\)\{")
POSTLUDE_RE = re.compile(r"^    \(\{ town:town")


def compute_slices(lines):
    markers = {}
    postlude_idx = None
    for idx, line in enumerate(lines):
        m = FN_RE.match(line)
        if m:
            markers[m.group(1)] = idx
        elif POSTLUDE_RE.match(line) and postlude_idx is None:
            postlude_idx = idx

    missing = [r for r in REGION_ORDER if r not in markers]
    if missing or postlude_idx is None:
        raise RuntimeError(f"Missing markers: regions={missing}, postlude={postlude_idx}")

    ordered = sorted(REGION_ORDER, key=lambda r: markers[r])
    slices = []
    slices.append(("prelude", 0, markers[ordered[0]]))
    for i, r in enumerate(ordered):
        start = markers[r]
        end = markers[ordered[i + 1]] if i + 1 < len(ordered) else postlude_idx
        slices.append((r, start, end))
    slices.append(("postlude", postlude_idx, len(lines)))
    return slices


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true", default=True, help="Analyze and verify round-trip without writing")
    ap.add_argument("--apply", action="store_true", help="Write split slices into src/js/reef3d/regions/")
    args = ap.parse_args()

    raw = TARGET.read_bytes()
    text = raw.decode("utf-8")
    lines = text.splitlines(keepends=True)
    slices = compute_slices(lines)

    reconstructed = "".join("".join(lines[s:e]) for _, s, e in slices)
    if reconstructed.encode("utf-8") != raw:
        print("FAIL: reconstructed slices do not match original byte-for-byte!", file=sys.stderr)
        sys.exit(1)

    total_lines = len(lines)
    print(f"region-scenery.js: {total_lines} lines, {len(raw)/1024:.1f} KB")
    for name, s, e in slices:
        chunk = "".join(lines[s:e])
        print(f"  {name:<10} L{s+1:>5}-L{e:<5} ({e-s:>5} lines, {len(chunk.encode('utf-8'))/1024:>6.1f} KB)")
    print("ROUND-TRIP CHECK: 100% byte-for-byte identical.")

    if args.apply:
        OUT_DIR.mkdir(parents=True, exist_ok=True)
        for name, s, e in slices:
            (OUT_DIR / f"{name}.js").write_bytes("".join(lines[s:e]).encode("utf-8"))
        print(f"Wrote {len(slices)} slice files to {OUT_DIR}")


if __name__ == "__main__":
    main()
