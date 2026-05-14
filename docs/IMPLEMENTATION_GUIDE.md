# Implementation Guide

This guide explains how to add new UI flows to the TopLive Web Flow Lab.

## Local Run

From repo root:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:8765/web/index.html#home
```

## File Responsibilities

| File | Responsibility |
| --- | --- |
| `web/index.html` | Static shell and cache-busted asset links. |
| `web/app.js` | Mock data, route state, screen renderers, overlays, click handlers. |
| `web/styles.css` | Layout, components, animation, responsive phone shell. |
| `web/assets/` | Product-ready local assets. |
| `design/tokens/` | Color/type tokens. |
| `docs/` | Agent-facing documentation. |

## Adding A New Route

1. Add any mock data near the existing data arrays in `web/app.js`.
2. Create `function newScreenNameScreen()`.
3. Add it to `renderers`:

```js
const renderers = {
  ...
  "new-route": newScreenNameScreen,
};
```

4. Add `data-target="new-route"` to the entry button.
5. Add CSS classes in `web/styles.css`.
6. Update `docs/SCREEN_AND_FLOW_MAP.md`.
7. If the route is part of a durable flow, update `docs/ROUTE_MAP.json`.

## Adding A New Overlay

1. Create a render function that returns a `.phone-overlay`.
2. Add an open function similar to `openGiftShopOverlay`.
3. Wire a trigger with `data-overlay="new-overlay"`.
4. Add a branch in the document click handler.
5. Keep the overlay static and local.

Do not use a route when the design is a bottom sheet or modal. Use an overlay.

## Adding A New User Flow

Define:

- Entry point.
- Screens or overlays.
- State variables.
- Default state.
- Loading state.
- Success state.
- Restricted/error state if relevant.
- Exit path.

Then implement:

1. State variables near the current global state in `web/app.js`.
2. Render functions that read those variables.
3. `data-*` actions.
4. Click-handler branches.
5. CSS states and transitions.
6. Documentation updates.

## State Pattern

The current prototype uses plain module-level variables:

```js
let currentScreen = "followings";
let currentChatTab = "all";
let currentHistoryTab = "all";
let matchFlowState = "idle";
let conversationBlocked = false;
```

Keep state simple. This is a mock app.

## Event Pattern

Use delegated click handling:

```js
document.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]");
  if (action) {
    ...
    return;
  }
});
```

Prefer `data-*` attributes over inline `onclick`.

## Styling Pattern

Use existing variables:

```css
color: var(--tl-color-colors-content100);
font-size: var(--tl-title-2-font-size);
line-height: var(--tl-title-2-line-height);
letter-spacing: var(--tl-title-2-letter-spacing);
```

All letter-spacing tokens are `0px`; keep them that way.

## Asset Pattern

Add product-ready assets under `web/assets/`.

Good:

```js
newIcon: "assets/icons/new-icon.svg"
```

Avoid referencing a desktop path, download path, or temporary file.

If reusing extracted iOS assets, reference `../design/assets/extracted/ios-xcassets/...` only when there is no local copy in `web/assets/`.

## QA Checklist

Before handing off:

- Open the target route locally.
- Check header, tabbar, and bottom composer do not jump.
- Check text sizes are not oversized.
- Check icons render and stay inside buttons.
- Check no iPhone home indicator appears.
- Check CoinShop does not open CoinShop from inside itself.
- Check GiftShop and CoinShop overlays close cleanly.
- Run:

```bash
node --check web/app.js
```

## Packaging

Run:

```bash
./scripts/build-agent-kit.sh
```

It creates `dist/toplive-agent-kit.zip`, a clean archive for another agent.

## What Not To Do

- Do not add npm or a framework unless requested.
- Do not add tracking/analytics.
- Do not use external image URLs in final UI.
- Do not hardcode random colors.
- Do not introduce visible explanatory UI.
- Do not create a desktop dashboard layout.
- Do not change app-level product rules silently; document them.
