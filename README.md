# TopLive Web Flow Lab

Interface-only web clone of the TopLive iOS app. Use it to design, prototype, and test new user flows without backend, real video, payments, chat delivery, or account services.

## Fast Start

Run from the repository root:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:8765/web/index.html#home
```

The app is static HTML/CSS/JS. No build step is required.

## Agent Entry Points

- `AGENTS.md` - the operating manual for any AI agent.
- `docs/HANDOFF_INSTRUCTIONS.md` - how another agent should unpack, run, and use this simulation package.
- `docs/AGENT_BRIEF.md` - product context, current scope, and non-negotiables.
- `docs/SCREEN_AND_FLOW_MAP.md` - screens, routes, overlays, transitions, and flow rules.
- `docs/DESIGN_SYSTEM.md` - tokens, typography, colors, assets, component rules.
- `docs/ICON_AND_ASSET_MAP.md` - what each icon/asset means and where to reuse it.
- `docs/IMPLEMENTATION_GUIDE.md` - how to add new screens and flows safely.
- `docs/ROUTE_MAP.json` - machine-readable route and overlay map.
- `docs/PACKAGE_CONTENTS.md` - clean archive contents and exclusions.

## Source Of Truth

- `web/index.html` - app shell.
- `web/app.js` - mock data, route state, render functions, and click handlers.
- `web/styles.css` - all layout and components.
- `web/assets/` - current product-ready assets used by the prototype.
- `design/tokens/` - color and typography tokens. Typography uses Inter and `letter-spacing: 0`.
- `design/assets/extracted/ios-xcassets/` - only extracted image assets still referenced by the web prototype when packaged.

## Current Screens

Hash routes:

```text
#followings
#online                (legacy lounge; bottom tab now points to #explore)
#home                  (legacy video-chat matching; bottom tab now points to #live)
#story                 (renders the V2 story design with cube transition + auto-advance)
#user-profile
#profile
#edit-profile
#coinshop
#chats
#history
#settings
#outgoing              (organic + combat variants by currentUserType)
#incoming              (avatar bg + 59s countdown + decline/accept)
#conversation
#active-call           (organic / combat variants — chat overlay + warning + input bar)
#rate
#live                  (replaces Video Chat in bottom tab)
#explore               (Explore/Connect segment, replaces Lounge)
#connect               (Tinder-style swipe deck — drag + tap to advance photos)
#crush                 (It's a Crush! match result)
#user-profile-v2       (V2 profile view, used from connect/live/explore)
#onboarding            (Welcome → Terms → Apple/Google → IDFA → Name → Age → Gender →
                        Avatar → Gesture → Interests → Languages → Yoti)
#chat-empty            (pre-conversation: Follow/Not now → Waiting → Mutual unlocked)
#support-chat          (TopLive Team / TopLive Assistant system chat)
```

Important overlays:

```text
coinshop                (CoinShop overlay from balance pills)
coinshop-modal          (Back-arrow CoinShop above gift-required sheet, Combat flow)
giftshop                (Gift shop overlay from chat/call)
match-filter            (Gender pill on legacy Home)
explore-filters         (Filter bottom-sheet on Explore)
media-picker            (Photo gallery sheet from chat input)
chat-actions/report/block
more-options            (⋯ bottom sheet: Copy ID / Block & Report / Unfollow)
gift-required           (Combat-scenario "Send a gift to enter the call" bottom sheet)
level-up-popup          (call/media disabled popup with 2-avatar stack + 3-step checklist)
unfollow-confirm        (iOS-style "Are you sure?" alert)
```

## Scenarios

Two persistable scenarios are selectable via the two-column switch under the phone
canvas (visible after onboarding). Each toggles `currentUserType` and re-routes to
`#live` so the flow can be observed fresh. The choice is saved to localStorage.

- **Scenario 1 — Organic user + streamer**: mutual call is free. Tap call →
  `#outgoing` (organic) → 2s → `#active-call` → rate → return to entry tab.
- **Scenario 2 — Combat user + streamer**: call requires a gift. Tap call →
  `#outgoing` (combat) → 1s → "Send a gift first" sheet. If user is on the
  `combatLowCoinsUserIds` list → opens CoinShop modal with back-arrow; tap back
  marks the user as refilled and the next attempt enters the call.

The onboarding flow can be replayed at any time by tapping the `9:41` clock in
the status bar — this clears the `toplive:onboarded` flag and routes back to
`#onboarding`.

## Live Backdrops

Stories, active-call bg, and the self-cam pip render as `<video autoplay loop
muted playsinline>` when an MP4 path is provided, otherwise fall back to an
animated still photo. Default sample MP4s live at:

- `web/assets/video/girl.mp4` (used as story bg + active-call bg)
- `web/assets/video/man.mp4` (used as self-pip in active-call)

These shipped samples are generic placeholders — drop your own portrait MP4s at
the same paths to swap them in. Per-user overrides via `videoUrl` in the `users`
/ `connectDeck` arrays in `web/app.js`.

## Portable Agent Kit

Run this whenever you want a clean handoff archive:

```bash
./scripts/build-agent-kit.sh
```

It creates:

```text
dist/toplive-agent-kit.zip
```

The archive excludes local junk, preview screenshots, old experimental prototypes, raw iOS source code, Swift files, source archives, and temporary build artifacts, while keeping everything needed to run the current clone and extend it.
