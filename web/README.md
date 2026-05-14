# Web Prototype

This folder contains the current clickable TopLive prototype.

## Open

From repo root:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:8765/web/index.html#home
```

## Files

- `index.html` - static shell.
- `app.js` - routes, mock data, screen rendering, overlays, interactions.
- `styles.css` - components, layout, motion, visual states.
- `assets/` - current assets used by the app.

## Routes

```text
#followings
#online
#home
#story
#user-profile
#profile
#edit-profile
#coinshop
#chats
#history
#settings
#outgoing
#incoming
#conversation
#active-call
#rate
```

## Development Rules

- Keep the app static.
- Add screens in `app.js`, styles in `styles.css`.
- Reuse existing render helpers and assets.
- Use tokens from `../design/tokens/`.
- Keep letter spacing at zero.
- Do not add home indicator UI.
- Update `../docs/SCREEN_AND_FLOW_MAP.md` and `../docs/ROUTE_MAP.json` when adding durable routes or flows.

## Removed From Portable Kit

The clean agent kit excludes old preview screenshots and experimental prototypes. The current runnable prototype is this folder plus `../design/tokens/` and referenced extracted iOS assets.
