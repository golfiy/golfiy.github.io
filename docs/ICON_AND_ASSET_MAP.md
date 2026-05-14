# Icon And Asset Map

Use this file when adding screens or flows. It explains what each current visual asset means and where to reuse it.

## Main Navigation Icons

| UI Meaning | Route | Asset |
| --- | --- | --- |
| Following / user grid | `#followings` | `design/assets/extracted/ios-xcassets/.../Tabs/ico_tab_followers.imageset/ico_followings@3x.png` |
| Lounge / online users | `#online` | `design/assets/extracted/ios-xcassets/.../Tabs/ico_tab_lounge.imageset/ico_lounge@3x.png` |
| Video Chat / matching | `#home` | `web/assets/icons/ico_videocall.svg` |
| Shop / CoinShop | `#coinshop` | `design/assets/extracted/ios-xcassets/.../Tabs/ico_tab_shop.imageset/ico_coinshop@3x.png` |
| Chats | `#chats` | `design/assets/extracted/ios-xcassets/.../Tabs/ico_tab_chat.imageset/ico_messages@3x.png` |

Rules:

- Active tab label is black on white screens.
- Video Chat icon is gray on normal screens and white only on the purple Video Chat screen.
- Shop counter uses `web/assets/icons/notif-badge.svg`.
- Chats counter uses the small red numeric badge rendered in CSS.

## Reusable Action Icons

| Meaning | Asset | Where Used |
| --- | --- | --- |
| Coin / balance | `web/assets/icons/ico_coin.png` | Top balance pills, CoinShop, chat balance. |
| Message / chat | `web/assets/icons/ico_messages.svg` | User cards, profile CTA, active-call chat button. |
| Video call | `web/assets/icons/ico_videocall.svg` | User cards, profile CTA, conversation header, call accept button, Video Chat tab. |
| Gift / GiftShop | `web/assets/icons/giftX.png` | Conversation composer, story, active call, GiftShop triggers. |
| End call | `web/assets/icons/ico_end.svg` | Outgoing call, incoming decline, active call end. |
| Notification badge | `web/assets/icons/notif-badge.svg` | Shop tab, Home call-history button. |
| Chat list tool | `design/assets/extracted/ios-xcassets/.../Chat/ico_data-check-list.imageset/ico_data-check-list@3x.png` | Chats top bar. |
| Request folder | `design/assets/extracted/ios-xcassets/.../Chat/ico_request_folder.imageset/ico_request_folder@3x.png` | Chats top bar with red counter. |

## Call Status Icons

| Meaning | Asset |
| --- | --- |
| Incoming call | `design/assets/extracted/ios-xcassets/.../VideoChats/call-statuses-incomming.imageset/call-statuses-incomming@3x.png` |
| Match | `design/assets/extracted/ios-xcassets/.../VideoChats/call-statuses-match.imageset/call-statuses-match@3x.png` |
| Missed call | `design/assets/extracted/ios-xcassets/.../VideoChats/call-statuses-missed.imageset/call-statuses-missed@3x.png` |
| Outgoing call | `design/assets/extracted/ios-xcassets/.../VideoChats/call-statuses-out.imageset/call-statuses-out@3x.png` |
| Rejected call | `design/assets/extracted/ios-xcassets/.../VideoChats/call-statuses-rejected.imageset/call-statuses-rejected@3x.png` |

These are used by `historyScreen` for Call History rows.

## User Imagery

| Purpose | Assets |
| --- | --- |
| User cards | `web/assets/generated-users/user-01.jpg` through `user-12.jpg` |
| Own avatar | `web/assets/generated-users/avatar-man.jpg` |
| Story screen | `web/assets/figma/story/story-bg.jpg`, `web/assets/figma/story/story-avatar.png` |
| Other profile | `web/assets/figma/profile/` |
| Own profile | `web/assets/figma/own-profile/` |
| Edit profile | `web/assets/figma/edit-profile/` |
| Calls and matching | `web/assets/figma/calls/`, `web/assets/figma/match-flow/`, `web/assets/figma/active-call/` |

Rules:

- Followings and Lounge cards should use women photos.
- The top-left own avatar should use the generated male avatar.
- Do not use remote images, blurred placeholders, or temporary desktop paths.

## Gifts

| Purpose | Assets |
| --- | --- |
| Chat and call gift strip | `web/assets/gifts/` |
| Current VCP GiftShop categories | `web/assets/figma/vcp-gifts/` |
| Gift button | `web/assets/icons/giftX.png` |

Gift data lives in `giftCategories` in `web/app.js`. Add new gift items there instead of duplicating markup in screens.

## CoinShop Assets

| Meaning | Asset |
| --- | --- |
| First 300 package artwork | `web/assets/package-view.png` |
| Coin icon | `web/assets/icons/ico_coin.png` |
| Coin package art | `design/assets/extracted/ios-xcassets/.../CoinsShop/ic_money_*` |

CoinShop cards use 24px radius. Balance pills open CoinShop as an overlay, except on the standalone `#coinshop` route.

## Gender Filter Assets

| Meaning | Asset |
| --- | --- |
| Female | `web/assets/gender/female.png` |
| Male | `web/assets/gender/male.png` |
| Both | `web/assets/gender/both.png` |

The filter opens from the gender pill on `#home`. It must stay centered and must not jump when tapping the icon, pill, or label.
