# 2026-05 Handoff Summary

This document is a quick reference for the next agent picking up the TopLive
Web Flow Lab. It complements `AGENTS.md` and `docs/HANDOFF_INSTRUCTIONS.md` with
a concrete map of what's been added since the original kit.

## Quick start

```bash
python3 -m http.server 8765 --bind 127.0.0.1
open http://127.0.0.1:8765/web/index.html#onboarding
```

The root `index.html` redirects to `#onboarding` on first visit.

## Big picture

The project now ships a **kickable end-to-end prototype** for two scenarios:

1. **Organic** — TopLive user calls another user / streamer; calls are free.
2. **Combat** — Combat user calls a streamer; calls require sending a gift,
   sometimes a CoinShop top-up first.

Both scenarios share the same surfaces (Live tab, Explore tab, stories, profile,
chat, calls) but branch on `currentUserType` (persisted in localStorage). A
hidden two-column scenario switch sits under the phone canvas and toggles
between them without an obvious "reset" gesture.

## Major additions since the original archive

### 1. Bottom tabs reshuffled
- Bottom tabs now show: `Following · Explore · Live · Shop · Chats`.
- `#home` (Video Chat) and `#online` (Lounge) stay valid routes for direct
  hash navigation but are NOT in the tabbar.

### 2. Onboarding (`#onboarding`)
Full first-launch flow: Welcome → Terms sheet → Apple/Google → IDFA →
Name (with fake iOS keyboard, real input) → Age (iOS wheel picker, min 18) →
Gender → Avatar (real file upload + skip) → Gesture verify (skip) →
Interests (chip groups, max 5) → Languages (search + radio, max 5) →
Yoti age verify → "Verification completed" toast on Live.

- Replay: tap the `9:41` clock area in the status bar — this clears the
  `toplive:onboarded` localStorage flag and routes back to onboarding.
- All assets are in `web/assets/onboarding/`.

### 3. Live tab (`#live`)
- 2-col grid of live cards (8 demo users).
- Tap on the card photo → `#story` (with that user's bg / name).
- Tap on the card name → `#user-profile-v2`.
- Tap the chat icon on a card → `#chat-empty` for that user.
- Floating "Start Live" CTA (visual only).

### 4. Explore tab (`#explore`)
- Two-column grid; segment control toggles between Explore and Connect.
- Filter button opens a bottom-sheet (`explore-filters`) with Gender/Age/
  Country/Interests/Languages/Status chips.
- Each card has Follow + 🖐. Once followed → swap to wide `👋 Say Hi!` button
  that goes to `#chat-empty` for that user.

### 5. Connect (`#connect`)
- Tinder-style swipe deck. Behind the top card a placeholder next card peeks
  out (scaled + dimmed).
- 5-photo carousel per card: tap card → next photo + progress segments advance.
- Drag left ≥ 80px → next user. Drag right ≥ 80px → `#crush` screen.
- Drag indicators: white circle with X (left) and + (right), faded by drag
  distance.
- Onboarding demo: when entering Connect from Explore (or any non-Connect
  screen), an auto-demo plays a left-then-right swipe with overlay copy
  "Swipe left to pass" / "Swipe right to follow".

### 6. Story V2 (`#story`)
- Background = the tapped card's photo (or its `videoUrl` if set).
- Animated progress bar fills over 8s, then auto-advances to the next user
  via a 3D cube transition (`preserve-3d` 2-face wrapper).
- Tap left half → previous user; tap right half → next user (with cube anim).
- Tap on name → `#user-profile-v2`.
- Tap on Chat CTA → `#chat-empty`.
- `<video>` element if `videoUrl` provided, else animated still photo.

### 7. Profile V2 (`#user-profile-v2`)
- Backdrop + portrait + Follow / ⋯ in top-right.
- Story-ring strip with Instagram-style pink→orange gradient.
- Chat CTA at the bottom routes to `#chat-empty`.

### 8. Chat-empty (`#chat-empty`)
Three states based on follow status:
- **Not followed**: "You can start conversation only after following each other"
  + purple `Follow` + grey `Not now` (returns to entry screen).
- **Followed but not mutual**: "You followed X. You can chat once she follows
  you back."
- **Mutual** (user is in `mutualFollowerIds`): full chat input bar with media
  icon + text field + send/gift swap.

Header has:
- ← back to the entry screen (tracked separately from call-return).
- Avatar + name (taps → `#user-profile-v2`).
- Green or grey video-call button.
- ⋯ menu (opens "More options" sheet: Copy User ID / Block & Report /
  Unfollow → iOS confirm alert → re-render).

### 9. Outgoing call (`#outgoing`)
- Full-bleed photo background with subtle Ken-Burns; 59s countdown ring at top
  center; gender symbol + age at bottom; red end-call button.
- **Organic**: after 2s → `#active-call` automatically.
- **Combat**: after 1s → `gift-required` bottom sheet pops over the screen.
  - Tap "Send gift and enter" → if user has coins → `#active-call`. If user is
    on `combatLowCoinsUserIds` → opens **CoinShop modal** (back-arrow, NOT
    tabbar). Tap Back → returns to gift sheet, and now user is marked
    "refilled" so the next attempt enters the call.
  - Tap "No, thanks" → returns to `#chat-empty`.

### 10. Incoming call (`#incoming`)
Same visual base as outgoing but with two buttons (decline + accept).

### 11. Active call (`#active-call`)
- Full-bleed `<video>` or animated photo of the recipient.
- Top: red decline (→ `#rate`) + filled flag (call report sheet).
- Self-cam pip: top-right, plays `ASSETS.calls.selfVideo` if set, else still
  photo of a man.
- Top-left warning bubble: "After 25 seconds, you will be charged 60 coins per
  minute" (combat only).
- Offer-pack pill (combat only).
- Floating chat overlay (2 messages + typing indicator).
- Gift strip.
- Bottom input: dark pill with avatar + "Write {Name}QQ…" + send arrow + white
  gift box on the right.

### 12. Rate conversation (`#rate`)
- Background = the screen the user came from (NOT the legacy purple matching
  page).
- Close / Send return to `callReturnScreen` (chat-empty).

### 13. Level Up popup (call/media-disabled)
- 2-avatar stack (me + the chat user).
- Title "Level up your connection" + subtitle ("To start a call…" or "To send
  media…").
- 3-item checklist:
  - "Follow each other" — checked (brand purple) if you've already followed.
  - "Exchange at least one message each" — always gray in prototype.
  - "Send or receive one Welcome Gift" — always gray in prototype.
- "Got it" closes.

### 14. Verified badge color
Now cyan (`#1fc8e9`) everywhere — was previously `lapalma2` navy. Crown VIP
icons removed entirely.

### 15. Live backdrops
`liveBackdrop({ photo, videoUrl })` helper renders `<video>` if URL given, else
animated still. Used in story bg, active-call bg, and self-pip. Default video
files live at:

- `web/assets/video/girl.mp4` (~2.8MB)
- `web/assets/video/man.mp4` (~5.5MB)

These are generic samplelib placeholders — replace with portrait clips for
real demos.

### 16. Support chats
TopLive Team and TopLive Assistant entries in `#chats` route to a separate
`#support-chat` screen with date pill + gray bubble + "Contact us" CTA. Avatars
use PNG assets:

- `assets/onboarding/toplive-logo.png` (Team)
- `assets/icons/system-assistant.png` (Assistant — currently the logo as a
  placeholder; drop a cartoon-woman PNG at the same path to swap).

## Key state variables (web/app.js)

| Variable | Purpose |
| --- | --- |
| `currentScreen` | Active route hash |
| `currentUserType` | `"organic"` / `"combat"` — persisted in `localStorage["toplive:scenario"]` |
| `followedUserIds` | Users I follow |
| `mutualFollowerIds` | Users who follow me (subset that unlocks chat on Follow) |
| `callLevelUpPendingIds` | Mutual users where call is still gated (popup with "Follow ✓" + 2 gray) |
| `combatLowCoinsUserIds` | Combat users that trigger the CoinShop modal on first gift attempt |
| `combatCoinsRefilled` | Set of users user has "topped up" coins for |
| `chatEmptyReturnScreen` | Back-target for `#chat-empty`'s ← arrow |
| `callReturnScreen` | Back-target for `#outgoing` / `#rate` (decoupled from above) |
| `connectCardIndex`, `connectCardPhotoIndex` | Connect deck cursors |
| `connectOnboardingShown` | Replays the swipe demo when entering Connect afresh |
| `selectedStoryUserId`, `storyReturnScreen` | Story navigation state |
| `onboardingStep`, `onboardingNameValue`, … | Onboarding form state |
| `mutualFollowerIds`, `combatLowCoinsUserIds`, etc. | Demo data sets |

## Key extensibility points

- Add a user: append to `users` (Live/Explore grid). For chat-empty to render
  fully you may want to also add to `mutualFollowerIds`.
- Add a Connect card: append to `connectDeck`. Each entry needs `photos: []`
  (5 entries) for the photo carousel to look right.
- Add a video to a user: add `videoUrl: "assets/video/xxx.mp4"` to that user
  in `users` or `connectDeck`.
- Toggle "low coins" / "fully leveled" demo behaviour by editing the relevant
  Set literals near the top of `app.js`.

## Known prototype limitations

- No real network / WebRTC / payments / chat delivery.
- Connect "video" placeholder fallback uses static photos with CSS
  pan/zoom — drop MP4s in `web/assets/video/` to enable real loops.
- Self-pip uses a generic man video by default — replace with a portrait clip
  for proper demo.
- The `system-assistant.png` placeholder copies the TopLive logo. Drop a
  cartoon-woman PNG at the same path to render the proper Assistant avatar.
