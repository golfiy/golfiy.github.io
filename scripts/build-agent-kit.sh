#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST="$ROOT/dist"
STAGE="$DIST/toplive-agent-kit"
ARCHIVE="$DIST/toplive-agent-kit.zip"

rm -rf "$STAGE"
mkdir -p "$STAGE"
mkdir -p "$STAGE/design/assets/extracted"

copy_path() {
  local src="$1"
  local dst="$2"
  if [[ -e "$src" ]]; then
    mkdir -p "$(dirname "$dst")"
    rsync -a "$src" "$dst"
  fi
}

copy_path "$ROOT/README.md" "$STAGE/README.md"
copy_path "$ROOT/AGENTS.md" "$STAGE/AGENTS.md"
copy_path "$ROOT/index.html" "$STAGE/index.html"
copy_path "$ROOT/docs/" "$STAGE/docs/"
copy_path "$ROOT/scripts/" "$STAGE/scripts/"
copy_path "$ROOT/design/tokens/" "$STAGE/design/tokens/"
copy_path "$ROOT/web/" "$STAGE/web/"

rm -rf "$STAGE/web/preview"
rm -rf "$STAGE/web/prototypes"
rm -f "$STAGE/web/assets/generated-users/source-contact-sheet.jpg"
find "$STAGE/web/assets" -name "reference.png" -delete
find "$STAGE/web/assets" -name "overview.png" -delete
rm -f "$STAGE/web/assets/figma/chat-media/background.png"
rm -f "$STAGE/web/assets/figma/edit-profile/photo-2-frame.png"
rm -f "$STAGE/web/assets/figma/edit-profile/photo-avatar.png"
rm -f "$STAGE/web/assets/figma/edit-profile/story-default.png"
rm -f "$STAGE/web/assets/icons/ico_coin.svg"
rm -f "$STAGE/web/assets/icons/giftX.svg"
find "$STAGE" -name ".DS_Store" -delete

python3 - "$ROOT" "$STAGE" <<'PY'
import pathlib
import re
import shutil
import sys

root = pathlib.Path(sys.argv[1])
stage = pathlib.Path(sys.argv[2])
app_js = (root / "web" / "app.js").read_text()

refs = sorted(set(re.findall(r"\.\./design/assets/extracted/ios-xcassets/[^\"')]+", app_js)))
for rel in refs:
    src = (root / "web" / rel).resolve()
    dst = (stage / "web" / rel).resolve()
    if not src.exists():
        raise SystemExit(f"Missing referenced asset: {rel}")
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, dst)
PY

find "$STAGE" -type d -empty -delete

cat > "$STAGE/START_HERE.txt" <<'TXT'
TopLive Agent Kit (2026-05 build)

1. Read AGENTS.md.
2. Read docs/HANDOFF_2026_05.md for a map of everything added since the
   original kit (onboarding, scenarios, calls, etc.).
3. Read docs/HANDOFF_INSTRUCTIONS.md for the boring infra notes.
4. This is a static UI simulation: no backend, no real calls, no real payments.
5. Run from the repo root:
   python3 -m http.server 8765 --bind 127.0.0.1
6. Open:
   http://127.0.0.1:8765/
   (root index.html redirects to #onboarding for first-launch flow)

Useful direct deep-links:
   http://127.0.0.1:8765/web/index.html#onboarding
   http://127.0.0.1:8765/web/index.html#live
   http://127.0.0.1:8765/web/index.html#explore
   http://127.0.0.1:8765/web/index.html#connect
   http://127.0.0.1:8765/web/index.html#chats

Scenario switch lives under the phone canvas — toggles Organic vs Combat user
flow. Tap "9:41" in the status bar to replay onboarding.

This kit intentionally excludes raw iOS source code, source archives, Swift files,
old preview screenshots, experimental prototypes, .git, and local temporary files.
TXT

rm -f "$ARCHIVE"
(
  cd "$DIST"
  zip -qry "$(basename "$ARCHIVE")" "toplive-agent-kit"
)

echo "$ARCHIVE"
