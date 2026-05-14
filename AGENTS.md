# Agent Operating Manual

This repository is a design and flow lab for a web clone of TopLive. It is not a production app. Your job is to create convincing, navigable, static UI flows that can be reviewed locally.

## Mission

Help the owner design new TopLive user flows: subscriptions, onboarding, registration, calls, chat, gifts, reports, blocks, paywalls, profile edits, and any extra screens needed for product tests.

The result should feel like the existing iOS app translated to web, not like a new product.

## Non-Negotiables

- Do not add real backend functionality.
- Do not add real payments, real chat delivery, real video, identity verification, analytics, or network calls.
- Use mock data and local assets only.
- Use Inter.
- Keep `letter-spacing: 0` in all typography tokens and styles.
- Use colors from `design/tokens/colors.css` or existing variables in `web/styles.css`; do not invent new one-off colors unless the owner explicitly approves.
- Reuse existing components before creating new ones.
- Preserve mobile-app proportions. The phone canvas is controlled by `--phone-w` and `--phone-h` in `web/styles.css`.
- Do not restore the iPhone home indicator; the owner explicitly asked to remove it.
- Keep navigation stable. Bottom navigation must not jump between screens.
- Coin balance opens CoinShop as an overlay, except on the standalone CoinShop route. CoinShop must not open another CoinShop.
- Gift button opens GiftShop. Conversation and active call use the same gift assets and category model.

## How To Work

1. Read `docs/AGENT_BRIEF.md`.
2. Read `docs/HANDOFF_INSTRUCTIONS.md`.
3. Read `docs/SCREEN_AND_FLOW_MAP.md`.
4. Read `docs/DESIGN_SYSTEM.md`.
5. Read `docs/ICON_AND_ASSET_MAP.md`.
6. For implementation details, read `docs/IMPLEMENTATION_GUIDE.md`.
7. Edit `web/app.js` for screens, mock data, route state, and interaction handlers.
8. Edit `web/styles.css` for layout and components.
9. Reuse assets from `web/assets/` first, then extracted iOS assets under `design/assets/extracted/ios-xcassets/`.
10. Verify locally with `python3 -m http.server 8765 --bind 127.0.0.1`.

## Current App Model

TopLive is a social live-video/chat app. The current clone emphasizes:

- Discovering users in Followings and Lounge.
- Starting random matching from the purple Video Chat screen.
- Coin balance and CoinShop purchase surfaces.
- Gift sending in chat and active calls.
- Chat list, conversation, media picker, report/block flows.
- Stories and another user's profile.
- Own profile, profile editing, settings.
- Call history, outgoing call, incoming call, active video call, and rate conversation.

## Route Contract

The hash is the route:

```text
#followings, #online, #home, #story, #user-profile, #profile, #edit-profile,
#coinshop, #chats, #history, #settings, #outgoing, #incoming, #conversation,
#active-call, #rate,
#live, #explore, #connect, #crush, #user-profile-v2
```

Bottom navigation order (2026-05): `Following · Explore · Live · Shop · Chats`.
`#home` and `#online` remain valid hashes but the bottom tabbar now points to
`#live` and `#explore` instead. `#story` uses the new V2 design.
`#user-profile-v2` is intentionally not linked from any in-app action — open
directly by hash to preview.

Route rendering is centralized in `renderers` inside `web/app.js`.

## Overlay Contract

Use `data-overlay` for sheets/modals:

```text
coinshop, giftshop, match-filter, media-picker, chat-actions
```

Overlay functions are in `web/app.js` near the sheet renderers. They are intentionally static and local.

## Follow/Story/Profile Contract

- User cards use `data-story-user`.
- Tapping a card opens `#story`.
- On story, tapping the avatar opens `#user-profile`.
- Follow state lives in `followedUserIds`.
- Follow buttons use `data-follow-user` so the existing elegant disappearing animation works.

## Chat Moderation Contract

Three-dot chat actions open a bottom menu:

1. Menu: Follow/Unfollow, QBI/report, block.
2. Report starts reason picker.
3. Selecting a reason enables Continue.
4. Continue opens Thanks for your report.
5. User can choose whether to block.
6. If blocked in conversation, input becomes unavailable and only Unblock/Delete Chat actions remain.
7. If blocked during active call report, the call closes and returns to Home.

## Call Contract

- Any visible video-call action opens `#outgoing`.
- Outgoing call has one action: end/cancel.
- Outgoing call auto-routes to `#active-call` after five seconds.
- Incoming call uses `#incoming` and has decline/accept.
- Accept routes to `#active-call`.
- Ending active call routes to `#rate`.
- Rate send/close returns to `#home`.

## Matching Contract

On `#home`:

1. Center button starts `searching`.
2. Found user appears with Accept and Next.
3. Accept shows loading/connecting.
4. Loading routes to `#active-call`.
5. Next restarts searching.

The match filter is opened from the gender pill. It must stay centered and must not jump horizontally.

## Clean Handoff

Use `./scripts/build-agent-kit.sh` to create `dist/toplive-agent-kit.zip`. This is the recommended payload for another agent. It excludes raw source archives and preview junk.
