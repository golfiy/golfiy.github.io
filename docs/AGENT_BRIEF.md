# TopLive Agent Brief

## What This Is

TopLive Web Flow Lab is a local interface-only clone of the TopLive iOS app. It exists so agents can create new screens and user flows quickly while preserving the app's current visual language.

The clone is not meant to be production software. It is a design instrument.

## Product Context

TopLive is a live video/chat social app. From the public app positioning, screenshots, iOS source structure, Figma references, and the current prototype, the product model is:

- Users discover people through Followings, Followers, Lounge/Online Users, stories, call history, and chat.
- Video calls and random video matching are central.
- Coins are the in-app currency.
- Gifts are a prominent monetization and engagement surface.
- Chat supports text, media, gift sending, report/block actions, and restricted states.
- Profiles include photos, stories, interests, country, gender, follow state, chat, and video-call actions.
- The app uses short, mobile-native flows with bottom tabs, top bars, bottom sheets, and full-screen call states.

## Current Prototype Scope

The web clone currently covers:

- Followings and Followers tabs.
- Lounge/Online Users.
- Video Chat home/matching screen.
- Match searching/found/loading flow.
- CoinShop standalone screen and overlay sheet.
- Chats list with All/Following/Unread/Support tabs.
- Conversation screen.
- Media picker bottom sheet.
- GiftShop bottom sheet with categories.
- Chat actions, report reason, report thanks, block/unblock/delete states.
- Story screen.
- Other user profile screen.
- Own profile screen.
- Edit profile screen.
- Call History.
- Settings.
- Outgoing call.
- Incoming call.
- Active call.
- Rate conversation.

## Design Intent

The app should feel:

- iOS-native.
- Dense but not cramped.
- Sexy, polished, and direct.
- Mobile-first.
- Smooth and component-driven.
- More like a real product screen than a marketing page.

Avoid:

- Landing-page sections.
- Decorative gradients that are not in the original surfaces.
- Random icon sets.
- New color themes.
- Oversized text.
- Letter spacing/tracking.
- Home indicator bars.
- Unstable tabbars or topbars.

## Technical Shape

The clone is static:

- `web/index.html` loads the shell.
- `web/app.js` owns routes, mock data, screen renderers, overlays, and interaction handlers.
- `web/styles.css` owns layout/components.
- `design/tokens/` owns colors and type.
- `web/assets/` owns product-ready local imagery and icons.
- `design/assets/extracted/ios-xcassets/` keeps iOS assets that are still referenced directly.

No framework is used. Do not introduce one unless the owner explicitly asks.

## Important Owner Preferences

- The owner wants agent-readable documentation and a clean transferable package.
- The owner expects direct implementation, not long proposals.
- The owner cares strongly about exact visual sizes, Figma fidelity, font sizes, and spacing.
- The owner dislikes visible junk, awkward typography, jumping navigation, broken icons, and excessive empty safe-area space.
- The owner asked for no iPhone home indicator.
- The owner asked for Inter and zero letter spacing.
