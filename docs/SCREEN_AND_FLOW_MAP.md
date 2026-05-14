# Screen And Flow Map

This file is the primary map for agents adding new TopLive screens or user flows.

## Route Table

| Route | Renderer | Purpose | Primary Entrypoints |
| --- | --- | --- | --- |
| `#followings` | `followingsScreen` | Grid of followed users and followers. | Bottom tab Following, own profile following row. |
| `#online` | `onlineScreen` | Lounge/Online Users discovery grid. | Bottom tab Lounge, Home Live Now pill. |
| `#home` | `homeScreen` | Purple Video Chat matching home. | Bottom tab Video Chat, rate close/send. |
| `#story` | `storyScreen` | Full-screen story for selected user. | User cards from Followings/Lounge. |
| `#user-profile` | `otherUserProfileScreen` | Public profile for another user. | Story avatar, conversation profile area. |
| `#profile` | `profileScreen` | Own profile. | Own avatar in top bars. |
| `#edit-profile` | `editProfileScreen` | Edit own profile. | Edit button on own profile. |
| `#coinshop` | `coinshopScreen` | Standalone CoinShop tab screen. | Bottom tab Shop. |
| `#chats` | `chatsScreen` | Chat inbox with tabs. | Bottom tab Chats, conversation back. |
| `#history` | `historyScreen` | Call History. | Home call-history button. |
| `#settings` | `settingsScreen` | Settings list. | Own profile settings button. |
| `#outgoing` | `outgoingScreen` | Outgoing call state. | Any video-call button. |
| `#incoming` | `incomingScreen` | Incoming call state. | Direct route / future simulated incoming trigger. |
| `#conversation` | `conversationScreen` | Direct chat with Abigail. | Chat rows, user/profile chat button, card chat buttons. |
| `#active-call` | `activeCallScreen` | In-call video interface. | Outgoing auto-route, incoming accept, match accept. |
| `#rate` | `rateConversationScreen` | Rate conversation after call. | Active call end button. |
| `#live` | `liveScreen` | Live broadcasters grid (replaces Video Chat in bottom tab). | Bottom tab Live. |
| `#explore` | `exploreScreen` | Explore tab with Explore/Connect inner segment (replaces Lounge in bottom tab). | Bottom tab Explore. |
| `#connect` | `connectScreen` | Tinder-style swipe deck reached from Explore → Connect segment. | Explore Connect segment. |
| `#crush` | `crushScreen` | "It's a Crush!" match screen after a right swipe in Connect. | Connect swipe right. |
| `#user-profile-v2` | `otherUserProfileScreenV2` | Alternative profile view (added to code, not wired into navigation). | Direct hash only. |

## Bottom Navigation

`bottomTabs(active)` renders:

| Key | Label | Target |
| --- | --- | --- |
| `followings` | Following | `#followings` |
| `lounge` | Explore | `#explore` |
| `live` | Live | `#live` |
| `shop` | Shop | `#coinshop` |
| `chats` | Chats | `#chats` |

(Legacy routes `#online` and `#home` still render — `#home` keeps the matchFlow purple screen for direct-hash usage, but the bottom tab no longer points to it.)

Rules:

- Active label is black, not purple.
- Video Chat icon is gray on normal screens and white only on the purple Video Chat screen.
- Shop notification uses `web/assets/icons/notif-badge.svg`.
- Do not add the iOS home indicator.

## Followings And Lounge

Entrypoints:

- Bottom tabs.
- Own profile following row to Followings.

Behavior:

- Followings has a `Following / Followers` segment.
- Followers indicator is a small badge.
- Lounge has `Popular / New`.
- User cards share one component: `userCard`.
- Tapping card background opens Story.
- Tapping chat icon opens Conversation.
- Tapping video icon opens Outgoing Call.
- User grids scroll; upper and lower bars can collapse on scroll like mobile Safari.

Data:

- Main card data lives in `users` and `followerUsers`.
- Story/profile details live in `userProfiles`.

## Story To Profile Flow

Flow:

1. Tap user card in Followings or Lounge.
2. Route to `#story`.
3. Story uses `selectedStoryUserId`.
4. Tap story avatar.
5. Route to `#user-profile`.
6. Profile back returns to previous story/profile context.

Follow:

- Follow button uses `data-follow-user`.
- On follow, the button animates away, then `followedUserIds` updates.

## Own Profile Flow

Entrypoints:

- Own avatar in top-left on main screens.

Flow:

1. Tap own avatar.
2. Route to `#profile`.
3. Settings button routes to `#settings`.
4. Edit button routes to `#edit-profile`.
5. Preview my Profile returns to `#profile`.
6. Back returns to `profileReturnScreen`.

## Video Chat / Matching Flow

Base screen:

- `#home`.
- Purple gradient screen.
- Top-left own avatar/username.
- Top-right coin component.
- Center circular animated match button.
- Gender filter chip opens Match Filter overlay.
- Live Now pill links to Lounge.
- Call History button links to `#history`.

State machine:

| State | Trigger | Result |
| --- | --- | --- |
| `idle` | route to `#home` | Default center call button. |
| `searching` | tap center button | Searching screen/state. |
| `found` | timer after searching | Found person with Accept and Next. |
| `loading` | Accept | Loading/connecting sequence. |
| `connecting` | short timer | Routes to `#active-call`. |

Rules:

- Match filter must not jump when tapping avatar, pill, or label.
- The filter sheet typography must stay small and token-backed.

## CoinShop

Entrypoints:

- Bottom Shop tab opens standalone `#coinshop`.
- Balance components open CoinShop overlay.
- The CoinShop overlay must not be able to open another CoinShop.

Design:

- Cards use 24px radius.
- First 300 package uses `web/assets/package-view.png`.
- Coin icon is `web/assets/icons/ico_coin.png`.
- Products currently include: 300, 150, 650, 1050, 2550, 7050, 11000.

## Chats List

Route: `#chats`.

Top bar:

- Own avatar left.
- Data-check-list icon.
- Request folder icon with red counter.
- Coin badge right.

Tabs:

- All.
- Following.
- Unread.
- Support.

Rows:

- Avatar 64px.
- Name 18/22 semibold style, token-backed.
- Preview 15/16.
- Time 13/16.
- Unread badge 22px min width.
- Online dot on some avatars.

Behavior:

- Tabs filter `chatRows` by `currentChatTab`.
- Tapping any row opens `#conversation`.

## Conversation

Route: `#conversation`.

Header:

- Back returns to `#chats`.
- Avatar and name open `#user-profile`.
- Video button opens `#outgoing`.
- Three dots open chat actions sheet.

Body:

- Mock outgoing and incoming bubbles.
- Translation subline is part of bubble content.

Bottom:

- Gift strip uses shared gift data.
- Media icon opens Media Picker overlay.
- Input is visual only.
- Gift button opens GiftShop overlay.

Blocked state:

- If `conversationBlocked = true`, message input is replaced with blocked copy plus Unblock/Delete Chat actions.

## Chat Actions / Report / Block

Entrypoint:

- Three dots in Conversation.

Flow:

1. Menu opens with Follow/Unfollow, QBI/report, and block actions.
2. Report opens reason picker.
3. Selecting a reason enables Continue.
4. Continue opens Thanks for your report.
5. User can toggle block.
6. Done closes sheet.
7. If block is enabled, `conversationBlocked = true`.

Active call report:

- Flag button in Active Call jumps directly to reason picker.
- If block is enabled and report is completed, the call closes and routes to `#home`.

## Media Picker

Entrypoint:

- Conversation media icon next to the input.

Behavior:

- Opens a bottom sheet based on the Figma media picker design.
- Uses local media cells from `web/assets/figma/chat-media/`.

## GiftShop

Entrypoints:

- Conversation gift button.
- Active call gift button.

Data:

- `giftCategories` in `web/app.js`.
- `currentGiftCategory` controls visible category.
- `vcpGift(index)` maps category assets to `web/assets/figma/vcp-gifts/`.

Rules:

- Keep text small.
- Do not duplicate gift data in multiple places.
- Conversation gift strip, active call gift strip, and GiftShop should stay consistent.

## Calls

Outgoing:

- Route `#outgoing`.
- One visible action: end/cancel.
- Auto-routes to `#active-call` after five seconds.

Incoming:

- Route `#incoming`.
- Decline returns Home.
- Accept opens Active Call.

Active:

- Route `#active-call`.
- Shared by accepted calls and successful matching.
- End routes to Rate Conversation.
- Chat icon is visual unless future flow asks otherwise.
- Gift button opens GiftShop.
- Flag opens report reason picker.

Rate:

- Route `#rate`.
- Close and Send return Home.

## Live Tab (new, 2026-05)

Route: `#live`. Replaces Video Chat in the bottom navigation.

Layout:

- Top bar: own avatar, "Live" title, coin balance pill.
- Two-column grid of `live-card` cells, each with photo background, name + age + verified, green "Live" pill, and 1–2 interest pills overlayed.
- Some cards (status `off`) instead show round chat + green video-call buttons in the bottom of the card.
- Floating "Start Live" purple pill near the tabbar.
- Bottom tabbar with Live highlighted.

Behavior:

- Tap card → opens `#story` (story-v2 design).
- Tap card video button → opens `#outgoing`.
- Coin pill → CoinShop overlay.
- "Start Live" is visual only.

## Explore Tab (new, 2026-05)

Route: `#explore`. Replaces Lounge in the bottom navigation.

Layout:

- Top bar: own avatar + coin balance pill.
- Title row with segmented control `Explore / Connect` and a filter button with red `3` notification badge.
- Two-column grid of `explore-card` cells: photo bg, name + verified, interest pills, "Follow" button + 🖐 wave button at the bottom.
- Bottom tabbar with Explore highlighted.

Behavior:

- Tap card body → opens story-v2.
- Tap Follow → standard `data-follow-user` follow animation.
- Tap "Connect" segment → routes to `#connect`.
- Filter button is visual only.

## Connect Cards (new, 2026-05)

Route: `#connect`. Tinder-like swipe deck.

Layout:

- Same top bar + segment row as Explore (Connect highlighted).
- Full-bleed photo card with progress bar at top, name + age + verified + Online status pill, "Common Interests" highlighted in brand-tint pills, bio + translate + interest pills + Languages section at bottom.
- Round action buttons bottom-right: ✕ (left swipe) and ♥ (right swipe gradient).

Behavior:

- Left swipe → animate card off-screen, advance `connectCardIndex`, render next card.
- Right swipe → animate, advance index, route to `#crush`.
- Segment "Explore" → back to `#explore`.

## Crush (new, 2026-05)

Route: `#crush`. Match-result screen after a right swipe.

Layout:

- Full-bleed bg photo + gradient.
- Top-left X close button → returns to `#connect`.
- Big "It's a Crush!" headline + subtitle "<name> just followed you — get those sparks flying ✨".
- White "Say something nice" CTA → opens `#conversation`.

## Profile V2 (new, 2026-05, not wired)

Route: `#user-profile-v2`. New profile-view layout. Added to code but NOT linked from any in-app action — open directly via the hash to preview.

Layout:

- Backdrop with blurred photo + centered photo card with rounded corners.
- Top: back arrow, Follow button, more menu.
- 8-segment photo-slider progress bar.
- Name + verified + country/gender + bio + translate + interest pills + Languages.
- Stories strip with avatar rings.
- Full-width white "Chat" CTA.

## Call History

Route: `#history`.

Tabs:

- All.
- Priority.
- Missed.

Rows:

- User avatar.
- Name and status line.
- Call status icon.
- Video call action routes to Outgoing.

## Settings

Route: `#settings`.

Static list:

- General toggles and settings.
- Privacy.
- Storage usage.
- Legal.

Use only as visual context unless the owner requests a settings flow.
