# Design System Notes

Use this file when extending the interface. It summarizes the current token and component rules.

For icon meanings and exact asset paths, read `ICON_AND_ASSET_MAP.md`.

## Typography

Source files:

- `design/tokens/typography.css`
- `design/tokens/typography.web.json`
- `design/tokens/typography.ios.json`

Rules:

- Font family is Inter.
- All text styles use `letter-spacing: 0`.
- Do not hardcode random font sizes. Use existing token variables from `design/tokens/typography.css`.
- If a new style is unavoidable, add it to the token JSON and CSS first, then use it.

Important token groups:

| Token group | Typical use |
| --- | --- |
| `largeTitle`, `sublargeTitle` | Rare large display states. |
| `title0`, `title1`, `title2`, `title3` | Nav titles, tabs, row names, profile names. |
| `headline*`, `subheadline*` | Buttons, compact labels, balances. |
| `body*` | Messages, profile body copy. |
| `footnote`, `subfootnote`, `caption*` | Metadata, statuses, prices, counters. |
| `button`, `buttonSmall` | Primary and small CTA text. |

## Colors

Source files:

- `design/tokens/colors.css`
- `design/tokens/colors.web.json`
- `design/tokens/colors.ios.json`

Rules:

- Use existing CSS variables.
- Do not introduce a new hex value in `web/styles.css` unless it is first added as a token.
- Brand purple is already defined as `--brand` in `web/styles.css`.
- Green call/action color is already defined as `--green`.
- Red/destructive color is already defined as `--red`.

Common semantic variables in `web/styles.css`:

```css
--brand
--brand-dark
--green
--red
--ink
--muted
--surface
--subtle
```

## Layout

Phone shell:

- `--phone-w: 393px`
- `--phone-h: 852px`
- `.phone` contains one `.screen`.

Rules:

- Screens should fill the phone canvas.
- Use fixed mobile proportions and token-backed spacing.
- Do not add visible in-app documentation text.
- Do not add the iPhone home indicator.
- Avoid cards inside cards.
- Keep bottom navigation stable.
- Keep buttons and icons inside their bounds.

## Icons

Primary app icons live in:

- `web/assets/icons/`
- `design/assets/extracted/ios-xcassets/`

Important current icons:

| Purpose | Asset |
| --- | --- |
| Coin | `web/assets/icons/ico_coin.png` |
| Gift button | `web/assets/icons/giftX.png` |
| Video call | `web/assets/icons/ico_videocall.svg` |
| Message/chat | `web/assets/icons/ico_messages.svg` |
| End call | `web/assets/icons/ico_end.svg` |
| Notification badge | `web/assets/icons/notif-badge.svg` |

Rules:

- Use the existing video-call icon for video buttons.
- Video icon is white inside green call buttons and gray/black where needed by context.
- Coin icon must be the PNG, not the old SVG.
- Gift button should be round in chat and active call.

## Imagery

Current product-ready imagery:

- Generated user photos: `web/assets/generated-users/`
- Profile/story/call Figma exports: `web/assets/figma/`
- Gift assets: `web/assets/gifts/` and `web/assets/figma/vcp-gifts/`
- Gender filter assets: `web/assets/gender/`

Rules:

- Use provided/generated user photos for user cards.
- User cards should use women photos.
- Own avatar should use the generated male avatar.
- Do not use blurred placeholder boxes for user photos.

## Components In Code

Reusable render helpers in `web/app.js`:

| Helper | Purpose |
| --- | --- |
| `statusBar` | Static iOS-like status bar. |
| `avatar` | Image avatar markup. |
| `balance` | Coin balance pill. |
| `chatCoinBadge` | Chats-specific coin badge. |
| `topBar` | Generic top bar with own avatar/back and coin balance. |
| `bottomTabs` | Main bottom navigation. |
| `userCard` / `userGrid` | Followings/Lounge cards. |
| `giftStripItems` | Reusable gift strip. |
| `coinshopScreen` / `coinshopContent` | Standalone and overlay CoinShop content. |
| `giftShopOverlay` | GiftShop sheet. |
| `chatActionsOverlay` | Menu/report/block sheets. |

When adding a flow, extend these helpers instead of duplicating markup.

## Current Component Details

### User Cards

- Shared between Followings and Lounge.
- Tall rounded cards, not squares.
- Name/status near top-left.
- Status close to name.
- Available dot is green; In Call dot is orange.
- Chat and Video buttons are circular with larger icons.

### Chats

- Top status/header/tabs total follows Figma proportions.
- Tabs are large title-style labels.
- Row avatar is 64px.
- Row separator starts after avatar area.

### Conversation

- Header is status bar + 64px nav.
- Profile area uses 48px avatar and single-line name.
- Name must not overlap avatar.
- Bottom composer is compact; no giant gap under input.

### CoinShop

- Card radius is 24px.
- First package uses `web/assets/package-view.png`.
- Coin icon uses `web/assets/icons/ico_coin.png`.

### GiftShop

- Category text and prices must stay small.
- Use the VCP gift category assets.

## Figma Relationship

Many screens were matched against Figma nodes during construction. The current code should be treated as the practical source of truth, with these Figma references useful when the owner asks for exact restyling:

- Main call/match/active call screens.
- Chat list.
- Conversation.
- Own profile and edit profile.
- Story.
- GiftShop and CoinShop.

If Figma and code disagree, ask the owner only when the difference changes product behavior. For normal visual fixes, match Figma and update this documentation.
