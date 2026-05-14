# Handoff Instructions For Agents

This package is a portable TopLive Web Flow Lab.

It is a static, local, interface-only simulation of the TopLive iOS app. It has no backend, no real calls, no real chat delivery, no real payments, no authentication, and no production services. Its purpose is to let agents create and test new user flows, screens, overlays, and UI states that look and behave like the current TopLive prototype.

## How To Run

From the unpacked package root:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:8765/web/index.html#home
```

No build step is required.

## What Is Inside

| Path | Purpose |
| --- | --- |
| `web/index.html` | Static browser entry. |
| `web/app.js` | Mock data, routes, screens, overlays, user-flow logic. |
| `web/styles.css` | All layout, typography, components, and animation. |
| `web/assets/` | Local images, icons, gifts, user photos, profile/call/story assets. |
| `design/tokens/` | Web typography and color tokens. |
| `design/assets/extracted/ios-xcassets/` | Only extracted image assets still required by the web prototype. |
| `docs/` | Product, route, flow, design, icon, and package documentation. |
| `AGENTS.md` | Main operating manual for agents. Read this first. |
| `README.md` | Short overview and run command. |
| `START_HERE.txt` | Minimal boot checklist. |

## What To Read First

1. `AGENTS.md`
2. `docs/AGENT_BRIEF.md`
3. `docs/SCREEN_AND_FLOW_MAP.md`
4. `docs/DESIGN_SYSTEM.md`
5. `docs/ICON_AND_ASSET_MAP.md`
6. `docs/IMPLEMENTATION_GUIDE.md`
7. `docs/ROUTE_MAP.json`

## What Agents Should Do With It

Use this package to:

- Add new static screens.
- Add new user flows.
- Add new overlays or bottom sheets.
- Adjust visual states.
- Prototype onboarding, registration, subscription, paywall, gift, chat, call, profile, report, or moderation flows.
- Keep all work local and visual.

Do not use this package to:

- Add real networking.
- Add real payments.
- Add real video/audio.
- Add real chat delivery.
- Add analytics.
- Import iOS source code.
- Replace the static prototype with a framework unless explicitly asked.

## Current Product Simulation

TopLive is modeled here as a live video/chat social app:

- Discover people in Followings and Lounge.
- Start random matching from the purple Video Chat screen.
- Open CoinShop from balances.
- Send gifts in chat and calls.
- Browse chats and call history.
- View stories and profiles.
- Edit own profile.
- Handle outgoing, incoming, active, and post-call rating states.
- Report, block, unblock, and delete chat states are simulated.

## Editing Rules

- Use `web/app.js` for screens, routes, mock state, and click behavior.
- Use `web/styles.css` for UI.
- Use existing render helpers before making new markup.
- Use `web/assets/` first for assets.
- Use `design/tokens/` for type and colors.
- Keep Inter, zero letter spacing, stable tabbars, no home indicator, and mobile-first proportions.
- Update documentation when adding durable routes, flows, components, or assets.

## QA Before Handoff

Run:

```bash
node --check web/app.js
```

Then open the local URL and check the touched routes visually:

```text
http://127.0.0.1:8765/web/index.html#home
```

Verify:

- Icons are visible and inside their buttons.
- User photos load.
- Text sizes match the style guide.
- Bottom navigation does not jump.
- CoinShop and GiftShop open/close cleanly.
- No iPhone home indicator appears.
