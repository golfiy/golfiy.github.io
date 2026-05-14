# Package Contents

The clean handoff archive is `dist/toplive-agent-kit.zip`.

## Included

| Path | Why It Is Included |
| --- | --- |
| `web/` | The runnable static TopLive prototype. |
| `web/assets/` | Local product imagery, icons, gifts, Figma exports, and generated users used by the prototype. |
| `design/tokens/` | Color and typography tokens used by the prototype. |
| `design/assets/extracted/ios-xcassets/` | Only the extracted iOS image files that `web/app.js` references directly. |
| `docs/` | Agent-facing product, route, flow, design, icon, and implementation documentation. |
| `AGENTS.md` | Mandatory operating instructions for future agents. |
| `README.md` | Fast start and overview. |
| `START_HERE.txt` | Shortest possible boot instructions. |
| `scripts/build-agent-kit.sh` | Rebuilds the clean archive. |

## Excluded

- Raw iOS source code.
- Source zip archives.
- Swift files and source references.
- `.git`.
- Desktop downloads.
- Old preview and prototype folders.
- Reference screenshots that are not required at runtime.
- Temporary files and `.DS_Store`.

## Run

From the unpacked archive root:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:8765/web/index.html#home
```
