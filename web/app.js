const ASSETS = {
  avatars: {
    luna: "assets/generated-users/user-01.jpg",
    maya: "assets/generated-users/user-02.jpg",
    aria: "assets/generated-users/user-03.jpg",
    nika: "assets/generated-users/user-04.jpg",
    sofia: "assets/generated-users/user-05.jpg",
    elena: "assets/generated-users/user-06.jpg",
    abigail: "assets/generated-users/user-07.jpg",
    olivia: "assets/generated-users/user-08.jpg",
    megan: "assets/generated-users/user-09.jpg",
    kira: "assets/generated-users/user-10.jpg",
    clara: "assets/generated-users/user-11.jpg",
    vera: "assets/generated-users/user-12.jpg",
    elizabeth: "assets/generated-users/user-12.jpg",
    activeCall: "assets/figma/match-flow/olimpia-found.png",
    username: "assets/generated-users/avatar-man.jpg",
  },
  icons: {
    tabFollowing: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/Tabs/ico_tab_followers.imageset/ico_followings@3x.png",
    tabLounge: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/Tabs/ico_tab_lounge.imageset/ico_lounge@3x.png",
    tabMatch: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/Tabs/ico_tab_matching.imageset/ico_matching@3x.png",
    tabLive: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/Tabs/ico_tab_live_stream.imageset/ico_tab_live_stream@3x.png",
    tabShop: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/Tabs/ico_tab_shop.imageset/ico_coinshop@3x.png",
    tabChat: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/Tabs/ico_tab_chat.imageset/ico_messages@3x.png",
    callHistory: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/Tabs/ico_tab_call_history.imageset/ico_call-history@3x.png",
    money150: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/CoinsShop/ic_money_150.imageset/ic_money_150@3x.png",
    money650: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/CoinsShop/ic_money_650.imageset/ic_money_650@3x.png",
    money1050: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/CoinsShop/ic_money_1050.imageset/ic_money_1050@3x.png",
    money2550: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/CoinsShop/ic_money_2550.imageset/ic_money_2550@3x.png",
    money7050: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/CoinsShop/ic_money_7050.imageset/ic_money_7050@3x.png",
    money11000: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/CoinsShop/ic_money_11000.imageset/ic_money_11000@3x.png",
    packageView: "assets/package-view.png",
    dealBg: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/CoinsShop/ico_deals_background.imageset/ico_deals_background@3x.png",
    settingsBlur: "assets/icons/settings-blur.png",
    settingsGift: "assets/icons/settings-gift.png",
    settingsBeauty: "assets/icons/settings-beauty.png",
    settingsNotification: "assets/icons/settings-notification.png",
    settingsManage: "assets/icons/settings-manage.png",
    settingsInvite: "assets/icons/settings-invite.png",
    settingsMail: "assets/icons/settings-mail.png",
    settingsRestore: "assets/icons/settings-restore.png",
    settingsLock: "assets/icons/settings-lock.png",
    settingsBlock: "assets/icons/settings-block.png",
    settingsTerms: "assets/icons/settings-terms.png",
    settingsPrivacy: "assets/icons/settings-privacy.png",
    cardChat: "assets/icons/ico_messages.svg",
    cardVideo: "assets/icons/ico_videocall.svg",
    endCall: "assets/icons/ico_end.svg",
    notifBadge: "assets/icons/notif-badge.svg",
    coin: "assets/icons/ico_coin.png",
    giftX: "assets/icons/giftX.png",
    chatList: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/Chat/ico_data-check-list.imageset/ico_data-check-list@3x.png",
    requestFolder: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/Chat/ico_request_folder.imageset/ico_request_folder@3x.png",
    callStatusIncoming: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/VideoChats/call-statuses-incomming.imageset/call-statuses-incomming@3x.png",
    callStatusMatch: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/VideoChats/call-statuses-match.imageset/call-statuses-match@3x.png",
    callStatusMissed: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/VideoChats/call-statuses-missed.imageset/call-statuses-missed@3x.png",
    callStatusOutgoing: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/VideoChats/call-statuses-out.imageset/call-statuses-out@3x.png",
    callStatusRejected: "../design/assets/extracted/ios-xcassets/Packages/PresentationData/Sources/PresentationData/Assets.xcassets/VideoChats/call-statuses-rejected.imageset/call-statuses-rejected@3x.png",
  },
  gender: {
    both: "assets/gender/both.png",
    female: "assets/gender/female.png",
    male: "assets/gender/male.png",
  },
  gifts: {
    bouquetHeart: "assets/gifts/bouquet-heart.png",
    pinkChampagne: "assets/gifts/pink-champagne.png",
    redWine: "assets/gifts/red-wine.png",
    kiss: "assets/gifts/kiss.png",
    doubleHeart: "assets/gifts/double-heart.png",
    candy: "assets/gifts/candy.png",
    iceCream: "assets/gifts/ice-cream.png",
    airplane: "assets/gifts/airplane.png",
    yellowCar: "assets/gifts/yellow-car.png",
    pendant: "assets/gifts/pendant.png",
    rose: "assets/gifts/rose.png",
    perfume: "assets/gifts/perfume.png",
    heart: "assets/gifts/heart.png",
    privateJet: "assets/gifts/vip-private-jet.png",
    silverBear: "assets/gifts/silver-bear.png",
    luxuryWatch: "assets/gifts/luxury-watch.png",
    secretKey: "assets/gifts/secret-key.png",
    chocolate: "assets/gifts/chocolate.png",
    strawberry: "assets/gifts/strawberry.png",
    marryMe: "assets/gifts/vip-marry-me.png",
    dragon: "assets/gifts/vip-dragon.png",
    interstellar: "assets/gifts/vip-interstellar.png",
    pearl: "assets/gifts/vip-pearl.png",
    jewelryBox: "assets/gifts/vip-jewelry-box.png",
  },
  figmaProfile: {
    backdrop: "assets/figma/profile/profile-bg.png",
    photo: "assets/figma/profile/profile-photo.png",
    stories: [
      "assets/figma/profile/story-0.png",
      "assets/figma/profile/story-1.png",
      "assets/figma/profile/story-2.png",
      "assets/figma/profile/story-3.png",
      "assets/figma/profile/story-4.png",
      "assets/figma/profile/story-5.png",
    ],
  },
  ownProfile: {
    avatar: "assets/generated-users/avatar-man.jpg",
    photos: [
      "assets/generated-users/avatar-man.jpg",
      "assets/figma/own-profile/photo-1.png",
      "assets/figma/own-profile/photo-2.png",
    ],
    stories: [
      "assets/figma/own-profile/story-1.png",
      "assets/figma/own-profile/story-2.png",
      "assets/figma/own-profile/story-3.png",
      "assets/figma/own-profile/story-4.png",
      "assets/figma/own-profile/story-5.png",
    ],
  },
  liveFlow: {
    storyBg: "assets/figma/story-v2/story-bg.png",
    connectCard: "assets/figma/connect/connect-card.png",
    crushBg: "assets/figma/crush/crush-bg.png",
    profileV2Bg: "assets/figma/profile-v2/profile-bg.png",
    profileV2Photo: "assets/figma/profile-v2/profile-photo.png",
  },
  editProfile: {
    avatarPhoto: "assets/generated-users/avatar-man.jpg",
    avatarOverlay: "assets/figma/edit-profile/photo-avatar-overlay.png",
    photo2: "assets/figma/edit-profile/photo-2.png",
    flagUs: "assets/figma/edit-profile/flag-us.png",
    storyAdd: "assets/figma/edit-profile/story-add.png",
  },
  story: {
    bg: "assets/figma/story/story-bg.jpg",
    avatar: "assets/figma/story/story-avatar.png",
  },
  chatMedia: {
    camera: "assets/figma/chat-media/camera.svg",
    chevronDown: "assets/figma/chat-media/chevron-down.svg",
    photos: [
      "assets/figma/chat-media/cell-0.png",
      "assets/figma/chat-media/cell-1.png",
      "assets/figma/chat-media/cell-2.png",
      "assets/figma/chat-media/cell-3.png",
      "assets/figma/chat-media/cell-4.png",
      "assets/figma/chat-media/cell-5.png",
      "assets/figma/chat-media/cell-6.png",
      "assets/figma/chat-media/cell-7.png",
      "assets/figma/chat-media/cell-8.png",
      "assets/figma/chat-media/cell-9.png",
      "assets/figma/chat-media/cell-10.png",
      "assets/figma/chat-media/cell-11.png",
      "assets/figma/chat-media/cell-12.png",
    ],
  },
  matchFlow: {
    searchingBg: "assets/figma/match-flow/searching-bg.png",
    searchingIcon: "assets/figma/match-flow/searching-icon.png",
    foundBg: "assets/figma/match-flow/olimpia-found.png",
    loadingBg: "assets/figma/match-flow/olimpia-loading.png",
    connectingBg: "assets/figma/match-flow/olimpia-connecting.png",
  },
  calls: {
    activeBg: "assets/figma/active-call/call-a.jpg",
    activeSelf: "assets/figma/active-call/camera-in-call.jpg",
    // Portrait MP4 loop for self-cam pip. Replace with an actual male
    // portrait clip in web/assets/video/man.mp4 for proper visual.
    selfVideo: "assets/video/man.mp4",
    activeOffer: "assets/figma/active-call/offer-pack.png",
    incomingBg: "assets/figma/calls/incoming-bg.png",
    outgoingBg: "assets/figma/calls/outgoing-bg.png",
    rateAvatar: "assets/figma/calls/rate-avatar.png",
    starFilled: "assets/figma/calls/star-filled.svg",
    starStroke: "assets/figma/calls/star-stroke.svg",
    rateGifts: [
      "assets/figma/calls/rate-gift-heart.png",
      "assets/figma/calls/rate-gift-perfume.png",
      "assets/figma/calls/rate-gift-diamond.png",
    ],
  },
};

const screens = [
  { id: "followings", title: "Followings", note: "Following/followers grid with live call affordances." },
  { id: "online", title: "Online Users", note: "Lounge discover tab with popular/new segments." },
  { id: "home", title: "Homescreen", note: "Matching start state with purple brand canvas." },
  { id: "story", title: "Story", note: "Fullscreen user story opened from profile cards." },
  { id: "user-profile", title: "User Profile", note: "Another user's profile preview opened from story avatar." },
  { id: "profile", title: "Your Profile", note: "Personal profile opened from the top-left avatar on main screens." },
  { id: "edit-profile", title: "Edit Profile", note: "Profile editing flow with photos, stories and account details." },
  { id: "coinshop", title: "Coinshop", note: "Coins grid, sale card, pack CTAs and shop tab active." },
  { id: "chats", title: "Chats", note: "Chat inbox with filters, unread badges and support rows." },
  { id: "history", title: "Call History", note: "Missed/rejected call history with quick video call action." },
  { id: "settings", title: "Settings", note: "Settings route with grouped list rows and toggles." },
  { id: "outgoing", title: "Outgoing Call", note: "Call request screen shown after tapping any call button." },
  { id: "incoming", title: "Incoming Call", note: "Fullscreen incoming call decision state." },
  { id: "conversation", title: "Conversation in Chat", note: "Chat detail with messages, gift carousel and input." },
  { id: "active-call", title: "Active Video Call", note: "Live call state with offers, gifts, self preview and follow CTA." },
  { id: "rate", title: "Rate Conversation", note: "Post-call rating and gift sheet." },
  { id: "live", title: "Live", note: "Live broadcasters grid with Start Live CTA — replaces Video Chat in bottom tab." },
  { id: "explore", title: "Explore", note: "Explore tab with two-column user grid and inner Explore/Connect segment — replaces Lounge in bottom tab." },
  { id: "connect", title: "Connect Cards", note: "Tinder-like swipe deck reached from Explore → Connect segment." },
  { id: "crush", title: "Crush Match", note: "It's a Crush! screen shown after a right swipe in Connect." },
  { id: "user-profile-v2", title: "User Profile (V2)", note: "New profile view variant — added to code, not wired into navigation." },
  { id: "onboarding", title: "Onboarding", note: "First-launch onboarding flow (Welcome → Terms → Apple/Google → IDFA → Name → Age → Gender → Avatar → Gesture → Interests → Languages → Yoti). Replay by tapping 9:41 in the status bar." },
  { id: "chat-empty", title: "Chat Empty", note: "Pre-conversation chat state opened from Profile V2 Chat CTA. Shows Follow/Not now CTA before follow, or 'You followed X' note after." },
];

let currentScreen = "followings";
let currentFollowTab = "following";
let currentChatTab = "all";
let currentGiftCategory = "popular";
let currentMatchFilter = "female";
let currentHistoryTab = "all";
let selectedStoryUserId = "maya";
let currentExploreTab = "explore";
let connectCardIndex = 0;
let connectOnboardingShown = false;
let connectOnboardingTimers = [];
let chatEmptyReturnScreen = "live";
let callReturnScreen = "chat-empty";
let currentSupportChat = "team"; // "team" | "assistant"
// Set of user IDs who already follow ME (for mutual-follow detection in chat).
// Default: a few demo accounts already follow you, others don't — to show both
// "waiting for mutual" and "mutual unlocked" states.
// Users in this set already follow YOU. Tapping Follow on them in chat-empty
// immediately unlocks the conversation (mutual). Anyone NOT in this set keeps
// the "waiting for mutual follow" state after you follow them.
const mutualFollowerIds = new Set(["maya", "abigail", "olivia", "luna", "kira", "elena"]);

// Mutual followers whose call is still disabled because the user hasn't yet
// exchanged messages / sent a gift. Tapping the gray call button on them
// triggers the "Level up your connection" popup ON TOP of the unlocked chat.
// Other mutual users have their call active and go straight to outgoing/active-call.
const callLevelUpPendingIds = new Set(["elena", "kira"]);
// User type drives chat call/media gating: organic free calls, combat needs gift.
// Persisted in localStorage so silent reloads keep the chosen scenario.
const SCENARIO_STORAGE_KEY = "toplive:scenario";
let currentUserType = (() => {
  try {
    const v = window.localStorage.getItem(SCENARIO_STORAGE_KEY);
    return v === "combat" ? "combat" : "organic";
  } catch (_) { return "organic"; }
})();
let conversationText = "";

// Combat scenario: some users start with "not enough coins". After visiting the
// CoinShop once they're refilled, so the next call attempt skips the shop.
const combatLowCoinsUserIds = new Set(["luna", "aria", "kira", "vera", "sofia"]);
const combatCoinsRefilled = new Set();
function hasEnoughCoinsForCombat() {
  if (currentUserType !== "combat") return true;
  if (combatCoinsRefilled.has(selectedStoryUserId)) return true;
  return !combatLowCoinsUserIds.has(selectedStoryUserId);
}
let storyReturnScreen = "followings";
let profileReturnScreen = "home";
let otherProfileReturnScreen = "story";
let matchFlowState = "idle";
let matchFlowTimers = [];
let outgoingCallTimer = null;
let conversationBlocked = false;
let selectedReportReason = "";
let reportShouldBlock = false;
const followedUserIds = new Set(["luna", "nika"]);

const reportReasons = [
  "Abusive behavior",
  "Mature content",
  "Threats",
  "Extremism",
  "Fraud",
  "Prohibited items",
  "Minor presence",
];

const users = [
  { id: "luna", name: "Luna", age: 24, cardName: "Megan", cardAge: 24, status: "Available", image: ASSETS.avatars.luna, verified: true, vip: true },
  { id: "maya", name: "Maya", age: 27, cardName: "Abigail", cardAge: 27, status: "In Call", image: ASSETS.avatars.maya, vip: true },
  { id: "aria", name: "Aria", age: 25, cardName: "Olivia", cardAge: 25, status: "In Call", image: ASSETS.avatars.aria, vip: true },
  { id: "nika", name: "Nika", age: 23, cardName: "Megan", cardAge: 23, status: "Available", image: ASSETS.avatars.nika },
  { id: "sofia", name: "Sofia", age: 21, cardName: "Megan", cardAge: 20, status: "Available", image: ASSETS.avatars.sofia },
  { id: "elena", name: "Elena", age: 29, cardName: "Quack_4", cardAge: 21, status: "Available", image: ASSETS.avatars.elena },
  { id: "abigail", name: "Abigail", age: 26, cardName: "Megan", cardAge: 22, status: "Available", image: ASSETS.avatars.abigail, verified: true },
  { id: "olivia", name: "Olivia", age: 25, cardName: "Abigail", cardAge: 26, status: "In Call", image: ASSETS.avatars.olivia },
  { id: "megan", name: "Megan", age: 23, cardName: "Olivia", cardAge: 28, status: "Available", image: ASSETS.avatars.megan },
  { id: "kira", name: "Kira", age: 28, cardName: "Rayna", cardAge: 25, status: "Available", image: ASSETS.avatars.kira, verified: true },
  { id: "clara", name: "Clara", age: 24, cardName: "Clara", cardAge: 24, status: "In Call", image: ASSETS.avatars.clara },
  { id: "vera", name: "Vera", age: 31, cardName: "Vera", cardAge: 31, status: "Available", image: ASSETS.avatars.vera },
];

const followerUsers = [
  { ...users[5], cardName: "Megan", cardAge: 24, status: "Available", verified: true, vip: true },
  { ...users[4], cardName: "Abigail", cardAge: 27, status: "In Call", vip: true },
  { ...users[1], cardName: "Olivia", cardAge: 25, status: "In Call", vip: true },
  { ...users[0], cardName: "Megan", cardAge: 23, status: "Available", verified: false, vip: false },
  { ...users[3], cardName: "Megan", cardAge: 20, status: "Available" },
  { ...users[2], cardName: "Quack_4", cardAge: 21, status: "Available", vip: false },
  { ...users[11], cardName: "Megan", cardAge: 22, status: "Available", verified: true },
  { ...users[10], cardName: "Abigail", cardAge: 26, status: "In Call" },
  { ...users[9], cardName: "Olivia", cardAge: 28, status: "Available" },
  { ...users[8], cardName: "Rayna", cardAge: 25, status: "Available", verified: true },
  { ...users[7], cardName: "Clara", cardAge: 24, status: "In Call" },
  { ...users[6], cardName: "Vera", cardAge: 31, status: "Available" },
];

const userProfiles = {
  luna: {
    displayName: "Luna, 24",
    profileName: "LunaQQ, 24",
    storyName: "Luna, 24",
    country: "Argentina",
    gender: "Female",
    image: ASSETS.avatars.luna,
    storyText: "Volutpat et dictum iaculis pellentesque fermentum ipsum ut.",
    bio: "The sun dipped below the horizon, casting golden hues across the ocean. A soft breeze rustled the palm leaves.",
    interests: ["Movies", "Camping", "Soccer", "Cycling", "Coffee"],
    profileImage: ASSETS.figmaProfile.photo,
    profileBackdrop: ASSETS.figmaProfile.backdrop,
    storyImages: ASSETS.figmaProfile.stories,
  },
  maya: {
    displayName: "Maya, 27",
    profileName: "AbigailQQ, 27",
    storyName: "Margo, 27",
    country: "Argentina",
    gender: "Female",
    image: ASSETS.avatars.maya,
    storyText: "Volutpat et dictum iaculis pellentesque fermentum ipsum ut.",
    bio: "The sun dipped below the horizon, casting golden hues across the ocean. A soft breeze rustled the palm leaves.",
    interests: ["Movies", "Camping", "Soccer", "Cycling", "Coffee"],
  },
  aria: {
    displayName: "Aria, 25",
    profileName: "AriaQQ, 25",
    storyName: "Aria, 25",
    country: "Brazil",
    gender: "Female",
    image: ASSETS.avatars.aria,
    storyText: "Soft city lights, a late playlist, and one more call before midnight.",
    bio: "Golden hour walks, strong coffee, and long talks after sunset. Always ready for a spontaneous trip.",
    interests: ["Movies", "Coffee", "Cycling", "Camping"],
  },
  nika: {
    displayName: "Nika, 23",
    profileName: "NikaQQ, 23",
    storyName: "Nika, 23",
    country: "Spain",
    gender: "Female",
    image: ASSETS.avatars.nika,
    storyText: "A small weekend escape and a camera roll full of warm light.",
    bio: "I collect little rituals: morning coffee, night drives, slow music, and beach air whenever I can get it.",
    interests: ["Coffee", "Soccer", "Movies"],
  },
  sofia: {
    displayName: "Sofia, 21",
    profileName: "SofiaQQ, 21",
    storyName: "Sofia, 21",
    country: "Italy",
    gender: "Female",
    image: ASSETS.avatars.sofia,
    storyText: "Sunset plans, bright shoes, and a tiny bit of chaos.",
    bio: "Easy laugh, loud playlists, quiet mornings. I like people who can keep a conversation alive.",
    interests: ["Camping", "Cycling", "Coffee"],
  },
  elena: {
    displayName: "Elena, 29",
    profileName: "ElenaQQ, 29",
    storyName: "Elena, 29",
    country: "Portugal",
    gender: "Female",
    image: ASSETS.avatars.elena,
    storyText: "Fresh air, open windows, and a message I almost sent.",
    bio: "Travel days, clean design, late dinners, and calls that run longer than planned.",
    interests: ["Movies", "Soccer", "Coffee"],
  },
  abigail: {
    displayName: "Abigail, 26",
    profileName: "AbigailQQ, 26",
    storyName: "Abigail, 26",
    country: "Canada",
    gender: "Female",
    image: ASSETS.avatars.abigail,
    storyText: "New place, good light, and a reason to stay online a little longer.",
    bio: "City weekends, soft mornings, dance playlists, and conversations that feel easy from the first minute.",
    interests: ["Movies", "Coffee", "Cycling"],
  },
  olivia: {
    displayName: "Olivia, 25",
    profileName: "OliviaQQ, 25",
    storyName: "Olivia, 25",
    country: "Thailand",
    gender: "Female",
    image: ASSETS.avatars.olivia,
    storyText: "One call before the night gets too quiet.",
    bio: "Warm weather, street food, seaside walks, and people who know how to laugh without trying too hard.",
    interests: ["Camping", "Coffee", "Soccer"],
  },
  megan: {
    displayName: "Megan, 23",
    profileName: "MeganQQ, 23",
    storyName: "Megan, 23",
    country: "France",
    gender: "Female",
    image: ASSETS.avatars.megan,
    storyText: "A tiny trip, a messy camera roll, and the best kind of late plans.",
    bio: "I like art dates, beach air, slow mornings, and calls that unexpectedly turn into stories.",
    interests: ["Movies", "Cycling", "Coffee"],
  },
  kira: {
    displayName: "Kira, 28",
    profileName: "KiraQQ, 28",
    storyName: "Kira, 28",
    country: "Poland",
    gender: "Female",
    image: ASSETS.avatars.kira,
    storyText: "Fresh makeup, bright city lights, and a mood worth sharing.",
    bio: "A little glamorous, a little spontaneous. I like fashion, sharp jokes, and honest attention.",
    interests: ["Movies", "Coffee", "Camping"],
  },
  clara: {
    displayName: "Clara, 24",
    profileName: "ClaraQQ, 24",
    storyName: "Clara, 24",
    country: "Germany",
    gender: "Female",
    image: ASSETS.avatars.clara,
    storyText: "Still online because the evening got interesting.",
    bio: "Long walks, clean playlists, weekend escapes, and people who can hold eye contact through a screen.",
    interests: ["Cycling", "Soccer", "Coffee"],
  },
  vera: {
    displayName: "Vera, 31",
    profileName: "VeraQQ, 31",
    storyName: "Vera, 31",
    country: "Mexico",
    gender: "Female",
    image: ASSETS.avatars.vera,
    storyText: "Sun, color, and a little bit of trouble in the best way.",
    bio: "Good food, loud music, soft sunsets, and calls that make the room feel warmer.",
    interests: ["Camping", "Movies", "Coffee"],
  },
};

const chatRows = [
  { name: "TopLive Team", text: "Welcome to TopLive!", time: "2h ago", unread: 0, system: "team", online: true, tabs: ["all", "support"] },
  { name: "TopLive Assistant", text: "Greetings! Messages that are rec...", time: "14h ago", unread: 0, system: "assistant", online: true, tabs: ["all", "support"] },
  { name: "Lindsey", text: "sent you a photo", time: "06.11", unread: 1, image: ASSETS.avatars.aria, online: true, tabs: ["all", "following", "unread"] },
  { name: "Rayna", text: "sent you a video", time: "06.11", unread: 0, image: ASSETS.avatars.nika, online: true, tabs: ["all", "following"] },
  { name: "Kianna", text: "sent you a Premium Message", time: "06.11", unread: 4, image: ASSETS.avatars.sofia, tabs: ["all", "unread"] },
  { name: "Stylla2000", text: "Incoming Video Call", time: "04.12", unread: 1, image: ASSETS.avatars.elena, online: true, tabs: ["all", "following", "unread"] },
];

const chatTabs = [
  { id: "all", label: "All" },
  { id: "following", label: "Following" },
  { id: "unread", label: "Unread" },
  { id: "support", label: "Support" },
];

const matchFilterOptions = [
  { id: "both", label: "Both", price: "Free", free: true, image: ASSETS.gender.both },
  { id: "female", label: "Female", price: "10", image: ASSETS.gender.female },
  { id: "male", label: "Male", price: "10", image: ASSETS.gender.male },
];

function vcpGift(index) {
  return `assets/figma/vcp-gifts/gift-${String(index).padStart(2, "0")}.png`;
}

const giftCategories = [
  {
    id: "popular",
    label: "Popular",
    icon: "gift",
    items: [
      { name: "Hi", price: "Free", free: true, image: vcpGift(0) },
      { name: "Holiday Heart", price: 500, image: vcpGift(1) },
      { name: "Snowman", price: 150, image: vcpGift(2) },
      { name: "Berry Wine", price: 100, image: vcpGift(3) },
      { name: "Stocking", price: 700, image: vcpGift(4) },
      { name: "Secret Key", price: 2000, image: vcpGift(5) },
      { name: "Strawberry", price: 150, image: vcpGift(6) },
      { name: "Heart", price: 50, image: vcpGift(7) },
      { name: "Sportcar", price: 3000, image: vcpGift(8) },
      { name: "Luxury Watch", price: 3000, image: vcpGift(9) },
      { name: "Perfume", price: 500, image: vcpGift(10) },
      { name: "Coffee", price: 70, image: vcpGift(11) },
    ],
  },
  {
    id: "vip",
    label: "VIP",
    icon: "crown",
    items: [
      { name: "Private Jet", price: 10000, image: vcpGift(12) },
      { name: "Royal Bear", price: 12000, image: vcpGift(13) },
      { name: "Luxury Watch", price: 15000, image: vcpGift(14) },
      { name: "Secret Key", price: 20000, image: vcpGift(15) },
      { name: "Chocolate Box", price: 25000, image: vcpGift(16) },
      { name: "Marry Me", price: 30000, image: vcpGift(17) },
      { name: "Dragon", price: 45000, image: vcpGift(18) },
      { name: "Interstellar", price: 50000, image: vcpGift(19) },
      { name: "Pearl", price: 60000, image: vcpGift(20) },
      { name: "Jewelry Box", price: 70000, image: vcpGift(21) },
      { name: "VIP Flight", price: 90000, image: vcpGift(22) },
      { name: "Royal Gift", price: 100000, image: vcpGift(23) },
    ],
  },
  {
    id: "romance",
    label: "Romance",
    icon: "heart",
    items: [
      { name: "Bouquet", price: 500, image: vcpGift(24) },
      { name: "Pink Champagne", price: 500, image: vcpGift(25) },
      { name: "Red Wine", price: 300, image: vcpGift(26) },
      { name: "Kiss", price: 50, image: vcpGift(27) },
      { name: "Double Heart", price: 1000, image: vcpGift(28) },
      { name: "Candy", price: 150, image: vcpGift(29) },
      { name: "Ice Cream", price: 100, image: vcpGift(30) },
      { name: "Airplane", price: 2000, image: vcpGift(31) },
      { name: "Orange Car", price: 3000, image: vcpGift(32) },
      { name: "Pendant", price: 10000, image: vcpGift(33) },
      { name: "Rose", price: 200, image: vcpGift(34) },
      { name: "Perfume", price: 500, image: vcpGift(35) },
    ],
  },
  {
    id: "special",
    label: "Special",
    icon: "star",
    items: [
      { name: "Heart Arrow", price: 1000, image: vcpGift(36) },
      { name: "Private Jet", price: 5000, image: vcpGift(37) },
      { name: "Silver Bear", price: 10000, image: vcpGift(38) },
      { name: "Luxury Watch", price: 15000, image: vcpGift(39) },
      { name: "Secret Key", price: 20000, image: vcpGift(40) },
      { name: "Chocolate", price: 25000, image: vcpGift(41) },
      { name: "Strawberry", price: 29000, image: vcpGift(42) },
      { name: "Marry Me", price: 30000, image: vcpGift(43) },
      { name: "Dragon", price: 35000, image: vcpGift(44) },
      { name: "Interstellar", price: 40000, image: vcpGift(45) },
      { name: "Pearl", price: 45000, image: vcpGift(46) },
      { name: "Jewelry Box", price: 50000, image: vcpGift(47) },
    ],
  },
];

const callRows = [
  { name: "Felicia Stanley, 32", status: "Missed Call", kind: "missed", tone: "danger", image: ASSETS.avatars.luna, tabs: ["all", "missed"] },
  { name: "Clara Montgomery, 24", status: "Incoming Call, 57 s", kind: "incoming", verified: true, online: true, image: ASSETS.avatars.clara, tabs: ["all", "priority"] },
  { name: "Mattie Matthews, 27", status: "Match, 8 s", kind: "match", image: ASSETS.avatars.aria, tabs: ["all", "priority", "matches"] },
  { name: "Pauline Lee, 33", status: "Match, 24 s", kind: "match", image: ASSETS.avatars.nika, tabs: ["all", "matches"] },
  { name: "Pauline Schroeder, 31", status: "Outgoing Call, 3 m", kind: "outgoing", online: true, image: ASSETS.avatars.olivia, tabs: ["all", "priority"] },
  { name: "Misty Powers, 32", status: "Missed Call", kind: "missed", tone: "danger", image: ASSETS.avatars.elizabeth, tabs: ["all", "missed"] },
  { name: "Vera Scott The Greatest, 21", status: "Rejected Call", kind: "rejected", tone: "warn", online: true, image: ASSETS.avatars.sofia, tabs: ["all"] },
  { name: "Beatrice Mason, 38", status: "Missed Call", kind: "missed", tone: "danger", image: ASSETS.avatars.elena, tabs: ["all", "missed"] },
  { name: "Virginia Gilbert, 24", status: "Outgoing Call, 3 m", kind: "outgoing", image: ASSETS.avatars.abigail, tabs: ["all"] },
  { name: "Lori Andrews, 46", status: "Outgoing Call, 3 m", kind: "outgoing", image: ASSETS.avatars.kira, tabs: ["all"] },
];

const historyTabs = [
  { id: "all", label: "All" },
  { id: "priority", label: "Priority" },
  { id: "missed", label: "Missed" },
  { id: "matches", label: "Matches" },
];

const tabMap = {
  followings: { icon: ASSETS.icons.tabFollowing, label: "Following", target: "followings" },
  lounge: { icon: ASSETS.icons.tabLounge, label: "Explore", target: "explore" },
  match: { icon: ASSETS.icons.cardVideo, label: "Video Chat", target: "home" },
  live: { icon: ASSETS.icons.tabLive, label: "Live", target: "live" },
  shop: { icon: ASSETS.icons.tabShop, label: "Shop", target: "coinshop" },
  chats: { icon: ASSETS.icons.tabChat, label: "Chats", target: "chats" },
};

function svgIcon(name) {
  const common = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const icons = {
    video: `<svg ${common}><rect x="3" y="6" width="12" height="12" rx="3"></rect><path d="M15 10l5-3v10l-5-3z"></path></svg>`,
    videoFilled: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="12" height="12" rx="3.5" fill="currentColor"></rect><path d="M16 10.4l4.2-2.6c.7-.4 1.8.1 1.8 1v6.4c0 .9-1 1.4-1.8 1L16 13.6z" fill="currentColor"></path></svg>`,
    chat: `<svg ${common}><path d="M5 7.5A5.5 5.5 0 0 1 10.5 2h3A5.5 5.5 0 0 1 19 7.5v1A5.5 5.5 0 0 1 13.5 14H11l-5 4v-4.5A5.5 5.5 0 0 1 5 8z"></path><path d="M9 8h.01M12 8h.01M15 8h.01"></path></svg>`,
    back: `<svg ${common}><path d="M15 18l-6-6 6-6"></path></svg>`,
    more: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2.15"></circle><circle cx="12" cy="12" r="2.15"></circle><circle cx="19" cy="12" r="2.15"></circle></svg>`,
    search: `<svg ${common}><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>`,
    list: `<svg ${common}><path d="M8 6h13M8 12h13M8 18h13"></path><path d="M3 6h.01M3 12h.01M3 18h.01"></path></svg>`,
    inbox: `<svg ${common}><path d="M4 5.5h16v9.2a3.8 3.8 0 0 1-3.8 3.8H7.8A3.8 3.8 0 0 1 4 14.7z"></path><path d="M4 13h4.4c.7 0 1.3.4 1.6 1l.4.8c.3.6.9 1 1.6 1s1.3-.4 1.6-1l.4-.8c.3-.6.9-1 1.6-1H20"></path></svg>`,
    phoneDown: `<svg ${common}><path d="M21 15.5c-2.8 2.8-6.2 4.2-9 4.2s-6.2-1.4-9-4.2l3.5-3.5c.8-.8 2-.8 2.8-.1l1.2 1c.9.7 2.2.7 3.1 0l1.2-1c.8-.7 2-.7 2.8.1z"></path></svg>`,
    flag: `<svg ${common}><path d="M6 21V4"></path><path d="M6 5h10.5l-1.3 4 1.3 4H6"></path></svg>`,
    stop: `<svg ${common}><circle cx="12" cy="12" r="9"></circle><path d="M6.8 17.2L17.2 6.8"></path></svg>`,
    trash: `<svg ${common}><path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="M19 6l-1 14H6L5 6"></path><path d="M10 11v5M14 11v5"></path></svg>`,
    userPlus: `<svg ${common}><path d="M15 19a6 6 0 0 0-12 0"></path><circle cx="9" cy="8" r="4"></circle><path d="M19 8v6M16 11h6"></path></svg>`,
    userMinus: `<svg ${common}><path d="M15 19a6 6 0 0 0-12 0"></path><circle cx="9" cy="8" r="4"></circle><path d="M16 11h6"></path></svg>`,
    switchCamera: `<svg ${common}><path d="M7 7h7.5a4.5 4.5 0 0 1 0 9H9"></path><path d="M10 4L7 7l3 3"></path><path d="M17 20l3-3-3-3"></path></svg>`,
    bell: `<svg ${common}><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 8h18c0-1-3-1-3-8"></path><path d="M10 21h4"></path></svg>`,
    lock: `<svg ${common}><rect x="4" y="10" width="16" height="10" rx="3"></rect><path d="M8 10V7a4 4 0 0 1 8 0v3"></path></svg>`,
    chevron: `<svg ${common}><path d="M9 18l6-6-6-6"></path></svg>`,
    mail: `<svg ${common}><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>`,
    gift: `<svg ${common}><rect x="3" y="8" width="18" height="12" rx="2"></rect><path d="M12 8v12M3 12h18"></path><path d="M12 8c-2-4-6-3-5-1 1 2 5 1 5 1zM12 8c2-4 6-3 5-1-1 2-5 1-5 1z"></path></svg>`,
    crown: `<svg ${common}><path d="M3 8l4.5 4 4.5-7 4.5 7L21 8v10H3z"></path><path d="M3 18h18"></path></svg>`,
    heart: `<svg ${common}><path d="M20.8 8.6c0 5-8.8 10.4-8.8 10.4S3.2 13.6 3.2 8.6A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.8 1.9z"></path></svg>`,
    star: `<svg ${common}><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"></path></svg>`,
    image: `<svg ${common}><rect x="3" y="5" width="18" height="14" rx="3"></rect><path d="M8 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path><path d="M21 16l-5-5-9 8"></path></svg>`,
    verified: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.3 1.9 3-.1 1.1 2.8 2.5 1.7-.8 2.9.8 2.9-2.5 1.7-1.1 2.8-3-.1-2.3 1.9L9.7 20l-3 .1-1.1-2.8-2.5-1.7.8-2.9-.8-2.9 2.5-1.7 1.1-2.8 3 .1z" fill="currentColor"></path><path d="M8.3 12.1l2.2 2.1 5.2-5.4" fill="none" stroke="var(--tl-color-colors-content100-inverted)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"></path></svg>`,
    close: `<svg ${common}><path d="M5 5l14 14M19 5L5 19"></path></svg>`,
    gear: `<svg ${common}><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 4.6 15 1.7 1.7 0 0 0 3 14H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"></path></svg>`,
    editUser: `<svg ${common}><path d="M14 19.5a6 6 0 0 0-10 0"></path><circle cx="9" cy="8" r="4"></circle><path d="M17 20l4-4-2-2-4 4v2z"></path><path d="M18.5 12.5l2 2"></path></svg>`,
    pencil: `<svg ${common}><path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"></path></svg>`,
    users: `<svg ${common}><path d="M16 18a4 4 0 0 0-8 0"></path><circle cx="12" cy="10" r="3"></circle><path d="M6.2 17a3 3 0 0 0-3.2 2M4.5 9.5a2.5 2.5 0 1 0 2.9 3.9M17.8 17a3 3 0 0 1 3.2 2M19.5 9.5a2.5 2.5 0 1 1-2.9 3.9"></path></svg>`,
    copy: `<svg ${common}><rect x="8" y="8" width="11" height="11" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1"></path></svg>`,
    restore: `<svg ${common}><path d="M3 12a9 9 0 0 1 15.4-6.4L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-15.4 6.4L3 16"></path><path d="M3 21v-5h5"></path></svg>`,
    plus: `<svg ${common}><path d="M12 5v14M5 12h14"></path></svg>`,
    movie: `<svg ${common}><rect x="4" y="6" width="16" height="12" rx="2"></rect><path d="M8 6l2 4M13 6l2 4M4 10h16"></path></svg>`,
    camping: `<svg ${common}><path d="M4 19l8-14 8 14z"></path><path d="M12 5v14M8 19l4-7 4 7"></path></svg>`,
    cycling: `<svg ${common}><circle cx="6" cy="17" r="3"></circle><circle cx="18" cy="17" r="3"></circle><path d="M9 17l3-6 3 6M12 11h4M11 8h.01"></path></svg>`,
    coffee: `<svg ${common}><path d="M5 8h11v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z"></path><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M7 4h8"></path></svg>`,
    soccer: `<svg ${common}><circle cx="12" cy="12" r="8"></circle><path d="M12 8l3 2-1 4h-4l-1-4zM12 8V4M9 10L5.5 8M15 10L18.5 8M10 14l-2 3M14 14l2 3"></path></svg>`,
  };
  return icons[name] || "";
}

function statusBar(theme = "dark") {
  return `
    <div class="status-bar ${theme}">
      <span>9:41</span>
      <span class="status-glyphs"><i></i><i></i><i></i></span>
    </div>
  `;
}

function avatar(src, className = "") {
  return `<img class="avatar ${className}" src="${src}" alt="">`;
}

function balance(amount = "12468", light = false, options = {}) {
  const classes = ["balance-pill", light ? "light" : "", options.compact ? "compact" : "", options.className || ""].filter(Boolean).join(" ");
  const overlayAttr = options.static ? "" : 'data-overlay="coinshop"';
  const plus = options.hidePlus ? "" : '<span class="balance-plus">+</span>';
  return `
    <button class="${classes}" ${overlayAttr} type="button" aria-label="Open CoinShop">
      <span class="coin-dot"></span>${amount}${plus}
    </button>
  `;
}

function chatCoinBadge(amount = "12468") {
  return `
    <button class="chat-coin-badge" data-overlay="coinshop" type="button" aria-label="Open CoinShop">
      <span class="coin-dot"></span>
      <strong>${amount}</strong>
      <span class="chat-coin-plus" aria-hidden="true"></span>
    </button>
  `;
}

function topBar({ title = "", back = false, amount = "12468", light = false, avatarSrc = ASSETS.avatars.username, staticBalance = false, hidePlus = false } = {}) {
  const navAttr = back ? 'data-target="followings"' : "data-own-profile";
  return `
    <div class="top-bar ${light ? "light" : ""}">
      <button class="icon-btn ghost" ${navAttr} type="button">
        ${back ? svgIcon("back") : avatar(avatarSrc, "tiny")}
      </button>
      <strong>${title}</strong>
      ${balance(amount, light, { static: staticBalance, hidePlus })}
    </div>
  `;
}

function bottomTabs(active) {
  const items = ["followings", "lounge", "live", "shop", "chats"];
  return `
    <nav class="tabbar">
      ${items.map((key) => {
        const tab = tabMap[key];
        const hot = key === active ? "active" : "";
        const badge = key === "chats" ? '<em>24</em>' : key === "shop" ? `<img class="tab-badge" src="${ASSETS.icons.notifBadge}" alt="">` : "";
        return `
          <button class="tab-${key} ${hot}" data-target="${tab.target}" type="button">
            <span>${badge}${tab.svg ? svgIcon(tab.svg) : `<img src="${tab.icon}" alt="">`}</span>
            <small>${tab.label}</small>
          </button>
        `;
      }).join("")}
    </nav>
  `;
}

function statusClass(status) {
  return status === "In Call" ? "in-call" : "available";
}

function currentStoryUser() {
  return userProfiles[selectedStoryUserId] || userProfiles.maya;
}

function interestIcon(interest) {
  const icons = {
    Movies: "movie",
    Camping: "camping",
    Soccer: "soccer",
    Cycling: "cycling",
    Coffee: "coffee",
  };
  return svgIcon(icons[interest] || "movie");
}

function interestChips(interests) {
  return interests.map((interest) => `<span>${interestIcon(interest)}${interest}</span>`).join("");
}

function userCard(user, index, mode = "follow") {
  const cardName = user.cardName || user.name;
  const cardAge = user.cardAge || user.age;
  const verified = user.verified ? `<span class="user-verify">${svgIcon("verified")}</span>` : "";
  // Crown icon disabled per request — was: `<span class="user-vip">…crown…</span>`
  const vip = "";
  return `
    <article class="user-card" data-story-user="${user.id}" style="--photo:url('${user.image}')">
      <div class="user-shade"></div>
      <div class="user-copy">
        <span class="user-name-row"><strong>${cardName}, ${cardAge}</strong>${verified}${vip}</span>
        <span class="user-status ${statusClass(user.status)}"><i></i>${user.status}</span>
      </div>
      <div class="user-actions">
        <button data-target="conversation" type="button" aria-label="Open chat"><img src="${ASSETS.icons.cardChat}" alt=""></button>
        <button data-target="outgoing" type="button" aria-label="Start video"><img src="${ASSETS.icons.cardVideo}" alt=""></button>
      </div>
    </article>
  `;
}

function userGrid(cards, mode = "follow") {
  return `
    <div class="user-scroll">
      <div class="user-grid">
        ${cards.map((user, index) => userCard(user, index, mode)).join("")}
      </div>
    </div>
  `;
}

function cardGrid(activeTab = "followings") {
  const isFollowers = currentFollowTab === "followers";
  const primaryClass = isFollowers ? "" : "active";
  const secondaryClass = isFollowers ? "active" : "";
  const cards = isFollowers ? followerUsers : users;
  return `
    <div class="screen white-screen directory-screen directory-followings" data-hide-chrome>
      ${statusBar()}
      ${topBar({ avatarSrc: ASSETS.avatars.username, amount: "12468" })}
      <div class="segment-head has-mini">
        <div>
          <button class="segment ${primaryClass}" data-follow-tab="following" type="button">Following</button>
          <button class="segment ${secondaryClass}" data-follow-tab="followers" type="button">Followers <b>249</b></button>
        </div>
        <span class="online-mini"><i></i>${isFollowers ? "249" : "23"}</span>
      </div>
      ${userGrid(cards)}
      ${bottomTabs(activeTab)}
      <div class="home-indicator"></div>
    </div>
  `;
}

function followingsScreen() {
  return cardGrid("followings");
}

function onlineScreen() {
  const loungeUsers = users.map((user, index) => (
    index === 0 ? { ...user, status: "Available" } : user
  ));
  return `
    <div class="screen white-screen directory-screen directory-lounge" data-hide-chrome>
      ${statusBar()}
      ${topBar({ avatarSrc: ASSETS.avatars.username, amount: "12468" })}
      <div class="segment-head">
        <div>
          <button class="segment active">Popular</button>
          <button class="segment">New <b>248</b></button>
        </div>
      </div>
      ${userGrid(loungeUsers, "online")}
      ${bottomTabs("lounge")}
      <div class="home-indicator"></div>
    </div>
  `;
}

function selectedMatchFilter() {
  return matchFilterOptions.find((option) => option.id === currentMatchFilter) || matchFilterOptions[1];
}

function matchFilterChip() {
  const selected = selectedMatchFilter();
  return `
    <button class="gender-chip filter-${selected.id}" data-overlay="match-filter" type="button">
      <img src="${selected.image}" alt="">
      <span>${selected.label}</span>
    </button>
  `;
}

function matchFlowBalance(amount = "12468") {
  return `
    <button class="match-flow-balance" data-overlay="coinshop" type="button" aria-label="Open CoinShop">
      <span class="coin-dot"></span>${amount}
    </button>
  `;
}

function matchFlowNav({ balanceAmount = "12468", showBalance = true, showBack = true } = {}) {
  return `
    <div class="match-flow-nav">
      ${statusBar("light")}
      <div class="match-flow-bar">
        <button class="match-flow-back ${showBack ? "" : "is-hidden"}" data-match-reset type="button" aria-label="Back">${svgIcon("back")}</button>
        <span></span>
        ${showBalance ? matchFlowBalance(balanceAmount) : "<span></span>"}
      </div>
    </div>
  `;
}

function matchSearchingScreen() {
  return `
    <div class="screen match-flow-screen match-searching-screen">
      <img class="match-flow-bg" src="${ASSETS.matchFlow.searchingBg}" alt="">
      ${matchFlowNav()}
      <p class="match-guidance">Inappropriate behavior will result in a permanent ban, while good behavior will get you much better matches!</p>
      <div class="match-search-rings">
        <span></span>
        <span></span>
        <span></span>
        <img src="${ASSETS.matchFlow.searchingIcon}" alt="">
      </div>
      <p class="match-search-copy">Searching...</p>
    </div>
  `;
}

function matchPersonMeta() {
  return `
    <div class="match-person-meta">
      <strong>Olimpia</strong>
      <span><i class="gender-mark"></i>26</span>
    </div>
  `;
}

function matchFoundScreen() {
  return `
    <div class="screen match-flow-screen match-found-screen">
      <img class="match-flow-bg" src="${ASSETS.matchFlow.foundBg}" alt="">
      ${matchFlowNav()}
      <div class="match-found-panel">
        ${matchPersonMeta()}
        <button class="match-accept" data-match-accept type="button">Accept</button>
        <button class="match-next" data-match-next type="button">Next</button>
      </div>
    </div>
  `;
}

function matchLoadingScreen(label = "", image = ASSETS.matchFlow.loadingBg) {
  return `
    <div class="screen match-flow-screen match-loading-screen">
      <img class="match-flow-bg" src="${image}" alt="">
      ${matchFlowNav({ showBalance: false, showBack: false })}
      <div class="match-loading-panel">
        ${label ? `<p class="match-connecting-label">${label}</p>` : ""}
        ${matchPersonMeta()}
        <span class="match-loader" aria-label="Loading"></span>
      </div>
    </div>
  `;
}

function homeScreen() {
  if (matchFlowState === "searching") return matchSearchingScreen();
  if (matchFlowState === "found") return matchFoundScreen();
  if (matchFlowState === "loading") return matchLoadingScreen();
  if (matchFlowState === "connecting") return matchLoadingScreen("Connecting...", ASSETS.matchFlow.connectingBg);
  return `
    <div class="screen match-screen">
      ${statusBar("light")}
      <div class="match-top">
        <button class="profile-chip" data-own-profile type="button">${avatar(ASSETS.avatars.username, "tiny")}<span>username</span></button>
        ${balance("4148", true)}
      </div>
      ${matchFilterChip()}
      <button class="match-pulse" data-match-start type="button">
        <span></span>
        <img src="${ASSETS.icons.cardVideo}" alt="">
      </button>
      <p class="tap-copy">Tap to Start Matching</p>
      <button class="home-call-history" data-target="history" type="button" aria-label="Open Call History">
        <img class="home-call-history-icon" src="${ASSETS.icons.callHistory}" alt="">
        <img class="home-call-history-badge" src="${ASSETS.icons.notifBadge}" alt="">
      </button>
      <button class="live-now" data-target="online" type="button">
        <span class="live-now-call" aria-hidden="true">${svgIcon("phoneDown")}</span>
        <strong>Live Now</strong>
        <span>${avatar(ASSETS.avatars.luna, "micro")}${avatar(ASSETS.avatars.maya, "micro")}${avatar(ASSETS.avatars.aria, "micro")}${avatar(ASSETS.avatars.nika, "micro")}</span>
      </button>
      ${bottomTabs("match")}
      <div class="home-indicator light"></div>
    </div>
  `;
}

function coinCard(pack, index) {
  const special = index === 0;
  return `
    <article class="coin-card ${special ? "special" : ""}">
      <strong>${pack.amount}</strong>
      <img src="${pack.icon}" alt="">
      <button type="button">${pack.old ? `<s>${pack.old}</s>` : ""}${pack.price}</button>
      ${pack.label ? `<em>${pack.label}</em>` : ""}
      ${special ? '<span class="sale-ribbon">75% OFF</span>' : ""}
    </article>
  `;
}

function coinPacksGrid() {
  const packs = [
    { amount: "300", price: "$0.99", old: "$3.90", icon: ASSETS.icons.packageView },
    { amount: "150", price: "$1.99", icon: ASSETS.icons.money150 },
    { amount: "650", price: "$6.99", icon: ASSETS.icons.money650 },
    { amount: "1050", price: "$10.99", icon: ASSETS.icons.money1050 },
    { amount: "2550", price: "$24.99", label: "POPULAR", icon: ASSETS.icons.money2550 },
    { amount: "7050", price: "$64.99", icon: ASSETS.icons.money7050 },
    { amount: "11000", price: "$94.99", label: "BEST", icon: ASSETS.icons.money11000 },
  ];
  return `<div class="coin-grid">${packs.map(coinCard).join("")}</div>`;
}

function coinshopRestore() {
  return `
    <section class="coinshop-restore" aria-label="Restore purchases">
      <p>To restore your purchases, please click the button bellow</p>
      <button type="button">${svgIcon("restore")}<span>Restore Purchases</span></button>
    </section>
  `;
}

function coinshopContent() {
  return `
    <div class="coinshop-scroll">
      ${coinPacksGrid()}
      ${coinshopRestore()}
    </div>
  `;
}

function coinshopScreen() {
  return `
    <div class="screen white-screen coinshop-screen">
      ${statusBar()}
      ${topBar({ title: "Get Coins", amount: "12468", staticBalance: true, hidePlus: true })}
      ${coinshopContent()}
      ${bottomTabs("shop")}
      <div class="home-indicator"></div>
    </div>
  `;
}

function coinshopOverlay() {
  return `
    <div class="phone-overlay coinshop-overlay">
      <button class="overlay-scrim" data-close-overlay type="button" aria-label="Close CoinShop"></button>
      <section class="coinshop-sheet" aria-label="CoinShop">
        ${statusBar()}
        <div class="modal-top">
          <button class="icon-btn coinshop-back" data-close-overlay type="button" aria-label="Close CoinShop">${svgIcon("back")}</button>
          <strong>Get Coins</strong>
          ${balance("12468", false, { static: true, hidePlus: true })}
        </div>
        ${coinshopContent()}
        <div class="home-indicator"></div>
      </section>
    </div>
  `;
}

function currentGiftItems() {
  return currentGiftCategoryData().items;
}

function currentGiftCategoryData() {
  return giftCategories.find((category) => category.id === currentGiftCategory) || giftCategories[0];
}

function giftThumb(gift, className = "") {
  return `<img class="gift-thumb ${className}" src="${gift.image}" alt="${gift.name}">`;
}

function formatGiftPrice(price) {
  return typeof price === "number" ? price.toLocaleString("en-US") : price;
}

function giftPrice(gift) {
  if (gift.free) return `<span class="giftshop-price free">${gift.price}</span>`;
  return `<span class="giftshop-price"><i class="gift-coin small"></i>${formatGiftPrice(gift.price)}</span>`;
}

function giftShopBalance() {
  return `
    <button class="giftshop-balance-pill" data-overlay="coinshop" type="button" aria-label="Open CoinShop">
      <span><i class="gift-coin"></i>12,468</span>
      <b>${svgIcon("plus")}</b>
    </button>
  `;
}

function giftCategoryNav() {
  return `
    <nav class="gift-category-nav" aria-label="Gift categories">
      ${giftCategories.map((category) => `
        <button class="${category.id === currentGiftCategoryData().id ? "active" : ""}" data-gift-category="${category.id}" type="button" aria-label="${category.label}">
          ${svgIcon(category.icon)}
        </button>
      `).join("")}
    </nav>
  `;
}

function giftXIcon(className = "") {
  return `<img class="gift-x-icon ${className}" src="${ASSETS.icons.giftX}" alt="">`;
}

function endCallIcon(className = "") {
  return `<img class="end-call-icon ${className}" src="${ASSETS.icons.endCall}" alt="">`;
}

function giftStripItems() {
  return giftCategories[0].items.slice(0, 8).map((gift) => `
    <button type="button" aria-label="${gift.name}">
      ${giftThumb(gift)}
      <small>${formatGiftPrice(gift.price)}</small>
    </button>
  `).join("");
}

function giftShopOverlay() {
  const category = currentGiftCategoryData();
  const items = currentGiftItems();
  return `
    <div class="phone-overlay giftshop-overlay">
      <button class="overlay-scrim giftshop-scrim" data-close-overlay type="button" aria-label="Close GiftShop"></button>
      <section class="giftshop-sheet" aria-label="GiftShop">
        ${giftShopBalance()}
        <div class="giftshop-list">
          <div class="giftshop-title">${category.label}</div>
          <div class="giftshop-grid">
            ${items.map((gift) => `
              <button class="giftshop-card" type="button" aria-label="${gift.name}">
                ${giftThumb(gift)}
                ${giftPrice(gift)}
              </button>
            `).join("")}
          </div>
        </div>
        ${giftCategoryNav()}
      </section>
    </div>
  `;
}

function matchFilterOverlay() {
  const selected = selectedMatchFilter();
  return `
    <div class="phone-overlay match-filter-overlay">
      <button class="overlay-scrim match-filter-scrim" data-close-overlay type="button" aria-label="Close gender filter"></button>
      <section class="match-filter-popover" aria-label="Gender filter">
        <button class="match-filter-anchor filter-${selected.id}" type="button">
          <img src="${selected.image}" alt="">
          <span>${selected.label}</span>
        </button>
        <div class="match-filter-card">
          <span class="match-filter-arrow"></span>
          <div class="match-filter-options">
            ${matchFilterOptions.map((option) => `
              <button class="match-filter-option filter-${option.id} ${option.id === currentMatchFilter ? "selected" : ""}" data-match-filter="${option.id}" type="button">
                <img src="${option.image}" alt="">
                <span class="match-filter-copy">
                  <strong>${option.label}</strong>
                  <small>${option.free ? option.price : `<i class="filter-coin"></i>${option.price}`}</small>
                </span>
                <span class="match-filter-check"></span>
              </button>
            `).join("")}
          </div>
          <div class="match-filter-bottom">
            <span class="match-filter-balance"><i class="filter-coin large"></i>4820</span>
            <button class="match-filter-coins" data-overlay="coinshop" type="button">Get Coins</button>
          </div>
        </div>
      </section>
    </div>
  `;
}

function profileScreen() {
  const photoCards = ASSETS.ownProfile.photos.map((src, index) => `
    <figure class="own-photo-card">
      <img src="${src}" alt="">
      ${index === 0 ? "<figcaption>Avatar</figcaption>" : ""}
    </figure>
  `).join("");
  const storyCards = ASSETS.ownProfile.stories.map((src) => `
    <figure class="own-story-card"><img src="${src}" alt=""></figure>
  `).join("");
  return `
    <div class="screen own-profile-screen">
      <section class="own-profile-top">
        ${statusBar()}
        <div class="own-profile-nav">
          <button class="own-profile-icon" data-target="${profileReturnScreen}" type="button" aria-label="Back">${svgIcon("back")}</button>
          <strong>Your Profile</strong>
          <span class="own-profile-tools">
            <button data-target="settings" type="button" aria-label="Settings">${svgIcon("gear")}</button>
            <button data-target="edit-profile" type="button" aria-label="Edit profile">${svgIcon("pencil")}</button>
          </span>
        </div>
        <div class="own-profile-user">
          <img src="${ASSETS.ownProfile.avatar}" alt="">
          <div>
            <h2>Alexander, 36 <span>${svgIcon("verified")}</span></h2>
            <p>
              <span>United States</span>
              <span>ID:93799922 <button type="button" aria-label="Copy profile ID">${svgIcon("copy")}</button></span>
            </p>
          </div>
        </div>
      </section>
      <div class="own-profile-body">
        <button class="own-profile-row following" data-target="followings" type="button">
          <span class="own-row-icon">${svgIcon("users")}</span>
          <span>Following</span>
          <b>256</b>
          <i>${svgIcon("chevron")}</i>
        </button>
        <div class="own-profile-row coins">
          <span class="own-row-icon coin"><i class="gift-coin"></i></span>
          <span>Coins</span>
          <b>220</b>
          <button data-overlay="coinshop" type="button">Get More Coins</button>
        </div>
        <section class="own-premium">
          <h3>TopLive Premium Plus</h3>
          <p>All of our extra features are available to be in complete control of your experience</p>
          <button type="button">Active until February 24, 2024</button>
        </section>
        <section class="own-media">
          <h3>Photos</h3>
          <div class="own-photo-strip">${photoCards}</div>
          <h3>Stories</h3>
          <div class="own-story-grid">
            <button class="own-story-add" type="button" aria-label="Add story"><span>${svgIcon("plus")}</span></button>
            ${storyCards}
          </div>
        </section>
      </div>
    </div>
  `;
}

function editPhotoCard({ src = "", label = "", avatar = false, add = false } = {}) {
  const image = src ? `<img src="${src}" alt="">` : "";
  return `
    <button class="edit-photo-card ${add ? "add" : ""} ${avatar ? "avatar-photo" : ""}" type="button" aria-label="${add ? "Add photo" : "Edit photo"}">
      ${image}
      ${label ? `<span class="edit-photo-label">${label}</span>` : ""}
      ${add ? `<i class="edit-plus">${svgIcon("plus")}</i>` : `<i class="edit-pencil">${svgIcon("pencil")}</i>`}
    </button>
  `;
}

function editProfileScreen() {
  const photoCards = [
    editPhotoCard({ add: true }),
    editPhotoCard({ src: ASSETS.editProfile.avatarPhoto, label: "Avatar", avatar: true }),
    editPhotoCard({ src: ASSETS.editProfile.photo2, label: "2" }),
    editPhotoCard({ add: true, label: "3" }),
    editPhotoCard({ add: true, label: "3" }),
    editPhotoCard({ add: true }),
    editPhotoCard({ add: true }),
  ].join("");
  return `
    <div class="screen edit-profile-screen">
      ${statusBar("light")}
      <div class="edit-profile-nav">
        <button class="edit-back" data-target="profile" type="button" aria-label="Back">${svgIcon("back")}</button>
        <strong>Edit Profile</strong>
        <span></span>
      </div>
      <main class="edit-profile-media">
        <section class="edit-media-section photos">
          <h2>Photos</h2>
          <div class="edit-photos-track">${photoCards}</div>
        </section>
        <section class="edit-media-section stories">
          <h2>Stories</h2>
          <div class="edit-stories-track">
            <button class="edit-story-add" type="button" aria-label="Add story">${svgIcon("plus")}</button>
            <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
        </section>
      </main>
      <section class="edit-account-sheet">
        <button class="edit-preview" data-target="profile" type="button">Preview my Profile</button>
        <h2>Account Details</h2>
        <div class="edit-account-list">
          <div class="edit-account-row with-line">
            <span>Username</span>
            <b>Alexander <i>${svgIcon("pencil")}</i></b>
          </div>
          <div class="edit-account-row">
            <span>Location</span>
            <b><img src="${ASSETS.editProfile.flagUs}" alt="">United States</b>
          </div>
          <div class="edit-account-row">
            <span>TopLive ID</span>
            <b>93799922 <i>${svgIcon("copy")}</i></b>
          </div>
          <div class="edit-account-row">
            <span>Age</span>
            <b>36</b>
          </div>
          <div class="edit-account-row">
            <span>Gender</span>
            <b>Male</b>
          </div>
        </div>
      </section>
    </div>
  `;
}

function storyScreen() {
  const user = currentStoryUser();
  return `
    <div class="screen story-screen" style="--story-photo:url('${ASSETS.story.bg}')">
      <div class="story-shade"></div>
      ${statusBar("light")}
      <div class="story-progress"><span></span><i></i></div>
      <div class="story-header">
        <button class="story-close" data-target="${storyReturnScreen}" type="button" aria-label="Close story">${svgIcon("close")}</button>
        <button class="story-person" data-user-profile="${selectedStoryUserId}" type="button">
          <img src="${ASSETS.story.avatar}" alt="">
          <strong>${user.storyName}</strong>
        </button>
        <button class="story-more" type="button" aria-label="More">${svgIcon("more")}</button>
      </div>
      <p class="story-caption">${user.storyText}</p>
      <button class="story-gift" data-overlay="giftshop" type="button" aria-label="Open gifts">${giftXIcon()}</button>
      <button class="story-video" data-target="outgoing" type="button">
        <img src="${ASSETS.icons.cardVideo}" alt="">
        <span>Video Call</span>
      </button>
    </div>
  `;
}

function storyThumbs(user) {
  const fallback = [ASSETS.avatars.luna, ASSETS.avatars.aria, ASSETS.avatars.nika, ASSETS.avatars.sofia, ASSETS.avatars.elena];
  const thumbs = user.storyImages || fallback;
  return thumbs.map((src, index) => `
    <button class="profile-story-thumb ${index === 0 ? "active" : ""}" type="button">
      <img src="${src === user.image ? ASSETS.avatars.maya : src}" alt="">
    </button>
  `).join("");
}

function otherUserProfileScreen() {
  const user = currentStoryUser();
  const followed = followedUserIds.has(selectedStoryUserId);
  const profilePhoto = user.profileImage || user.image;
  const profileBackdrop = user.profileBackdrop || user.image;
  return `
    <div class="screen other-profile-screen" style="--profile-photo:url('${profilePhoto}'); --profile-bg:url('${profileBackdrop}')">
      <div class="profile-backdrop"></div>
      ${statusBar("light")}
      <div class="other-profile-top">
        <button class="profile-flow-back" data-target="${otherProfileReturnScreen}" type="button" aria-label="Back">${svgIcon("back")}</button>
        ${followed ? '<span class="follow-slot empty"></span>' : `<button class="profile-follow" data-follow-user="${selectedStoryUserId}" type="button">Follow</button>`}
        <button class="profile-flow-more" type="button" aria-label="More">${svgIcon("more")}</button>
      </div>
      <section class="other-profile-hero">
        <div class="profile-story-progress"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
        <div class="other-profile-copy">
          <h2>${user.profileName} <span>${svgIcon("verified")}</span></h2>
          <p class="profile-meta">
            <span><i class="country-flag"></i>${user.country}</span>
            <b><i class="gender-mark"></i>${user.gender}</b>
          </p>
          <p class="profile-bio">${user.bio} <button type="button">more</button></p>
          <button class="translation-link" type="button">See translation</button>
          <div class="profile-interest-tags">${interestChips(user.interests)}</div>
        </div>
        <div class="profile-story-strip">${storyThumbs(user)}</div>
      </section>
      <div class="other-profile-actions">
        <button class="profile-chat" data-target="conversation" type="button"><img src="${ASSETS.icons.cardChat}" alt=""><span>Chat</span></button>
        <button class="profile-video" data-target="outgoing" type="button"><img src="${ASSETS.icons.cardVideo}" alt=""><span>Video Call</span></button>
      </div>
    </div>
  `;
}

function chatsScreen() {
  const rows = chatRows.filter((row) => row.tabs.includes(currentChatTab));
  return `
    <div class="screen white-screen chat-screen">
      ${statusBar()}
      <div class="chat-header">
        <button class="chat-head-button" data-own-profile type="button" aria-label="Open your profile">
          ${avatar(ASSETS.avatars.username, "chat-head")}
        </button>
        <div class="chat-tools">
          <button class="chat-tool-icon" type="button" aria-label="Chat list"><img src="${ASSETS.icons.chatList}" alt=""></button>
          <button class="chat-tool-icon" type="button" aria-label="Inbox"><img src="${ASSETS.icons.requestFolder}" alt=""><em>12</em></button>
          ${chatCoinBadge("12468")}
        </div>
      </div>
      <div class="chat-tabs">
        ${chatTabs.map((tab) => `
          <button class="${tab.id === currentChatTab ? "active" : ""}" data-chat-tab="${tab.id}" type="button">${tab.label}</button>
        `).join("")}
      </div>
      <div class="list chat-list">
        ${rows.map((row) => {
          const isSystem = Boolean(row.system);
          const sysSrc = row.system === "team"
            ? "assets/onboarding/toplive-logo.png"
            : "assets/icons/system-assistant.png";
          const avatarMarkup = isSystem
            ? `<img class="avatar chat-avatar-system chat-system-${row.system}" src="${sysSrc}" alt="">`
            : avatar(row.image);
          const dataAttr = isSystem ? `data-support-chat="${row.system}"` : 'data-target="conversation"';
          return `
            <button class="chat-row" ${dataAttr} type="button">
              <span class="chat-avatar-wrap">
                ${avatarMarkup}
                ${row.online ? "<i></i>" : ""}
              </span>
              <span class="row-copy"><strong>${row.name}</strong><small>${row.text}</small></span>
              <span class="row-meta"><small>${row.time}</small>${row.unread ? `<em>${row.unread}</em>` : ""}</span>
            </button>
          `;
        }).join("")}
      </div>
      ${bottomTabs("chats")}
      <div class="home-indicator"></div>
    </div>
  `;
}

function historyScreen() {
  const rows = callRows.filter((row) => row.tabs.includes(currentHistoryTab));
  const statusIcons = {
    incoming: ASSETS.icons.callStatusIncoming,
    match: ASSETS.icons.callStatusMatch,
    missed: ASSETS.icons.callStatusMissed,
    outgoing: ASSETS.icons.callStatusOutgoing,
    rejected: ASSETS.icons.callStatusRejected,
  };
  return `
    <div class="screen white-screen history-screen">
      ${statusBar()}
      <div class="history-nav">
        <div class="history-nav-side">
          <button class="history-back" data-target="home" type="button" aria-label="Back">${svgIcon("back")}</button>
        </div>
        <strong>Call History</strong>
        <div class="history-nav-side history-nav-right">${balance("12468")}</div>
      </div>
      <div class="history-tabs">
        ${historyTabs.map((tab) => `
          <button class="${tab.id === currentHistoryTab ? "active" : ""}" data-history-tab="${tab.id}" type="button">${tab.label}</button>
        `).join("")}
      </div>
      <div class="history-list">
        ${rows.map((row) => `
          <div class="history-row">
            <span class="history-avatar-wrap">
              ${avatar(row.image, "history-avatar")}
              ${row.online ? '<i class="history-online-dot"></i>' : ""}
            </span>
            <span class="history-user-info">
              <span class="history-name-line">
                <strong class="history-name ${row.tone || ""}">${row.name}</strong>
                ${row.verified ? `<span class="history-verify">${svgIcon("verified")}</span>` : ""}
              </span>
              <span class="history-status-line">
                <img class="history-status-icon" src="${statusIcons[row.kind]}" alt="">
                <small>${row.status}</small>
              </span>
            </span>
            <span class="history-call-zone">
              <button class="history-call-action" data-target="outgoing" type="button" aria-label="Video call ${row.name}">
                <img src="${ASSETS.icons.cardVideo}" alt="">
              </button>
            </span>
          </div>
        `).join("")}
      </div>
      <div class="home-indicator"></div>
    </div>
  `;
}

function settingsIcon(path, fallback) {
  return path ? `<img src="${path}" alt="">` : svgIcon(fallback);
}

function settingsRow({ icon, label, toggle, value, danger }) {
  return `
    <button class="settings-row" type="button">
      <span class="settings-icon">${settingsIcon(icon)}</span>
      <span>${label}</span>
      ${toggle !== undefined ? `<i class="toggle ${toggle ? "on" : ""}"></i>` : `<small>${value || ""}</small>${svgIcon("chevron")}`}
    </button>
  `;
}

function settingsScreen() {
  const rows = [
    ["General", null],
    [null, { icon: ASSETS.icons.settingsBlur, label: "Blur Effect", toggle: true }],
    [null, { icon: ASSETS.icons.settingsGift, label: "One-click Gifting", toggle: true }],
    [null, { icon: ASSETS.icons.settingsBeauty, label: "Beauty Effects" }],
    [null, { icon: ASSETS.icons.settingsNotification, label: "Notifications" }],
    [null, { icon: ASSETS.icons.settingsManage, label: "Manage Account" }],
    [null, { icon: "", label: "Speedy Gifts Sending", toggle: true }],
    [null, { icon: ASSETS.icons.settingsInvite, label: "Invite Friends" }],
    [null, { icon: ASSETS.icons.settingsMail, label: "Contact Us" }],
    [null, { icon: ASSETS.icons.settingsRestore, label: "Restore Purchases" }],
    ["Privacy", null],
    [null, { icon: ASSETS.icons.settingsLock, label: "Passcode Lock", value: "Off" }],
    [null, { icon: ASSETS.icons.settingsBlock, label: "Blocked List" }],
    ["Storage Usage", null],
    [null, { icon: "", label: "Free Up Space", value: "Clearable space: 0 bytes" }],
    ["Legal", null],
    [null, { icon: ASSETS.icons.settingsTerms, label: "Terms & Conditions" }],
    [null, { icon: ASSETS.icons.settingsPrivacy, label: "Privacy Policy" }],
  ];
  return `
    <div class="screen white-screen settings-screen">
      ${statusBar()}
      ${topBar({ title: "Settings", back: true })}
      <div class="settings-list">
        ${rows.map(([section, row]) => section ? `<p class="settings-section">${section}</p>` : settingsRow(row)).join("")}
        <p class="version">TopLive Version 1.3.0</p>
      </div>
      <div class="home-indicator"></div>
    </div>
  `;
}

function mediaPickerCells() {
  const [cameraPhoto, ...photos] = ASSETS.chatMedia.photos;
  const visiblePhotos = photos.concat(photos.slice(9, 12));
  return `
    <button class="media-cell media-cell-camera" type="button" aria-label="Open camera" style="--i:0">
      <img src="${cameraPhoto}" alt="">
      <span><img src="${ASSETS.chatMedia.camera}" alt=""></span>
    </button>
    ${visiblePhotos.map((src, index) => `
      <button class="media-cell" type="button" aria-label="Select photo" style="--i:${index + 1}">
        <img src="${src}" alt="">
        <span class="media-select"></span>
      </button>
    `).join("")}
  `;
}

function mediaPickerOverlay() {
  return `
    <div class="phone-overlay media-picker-overlay">
      <button class="overlay-scrim media-picker-scrim" data-close-overlay type="button" aria-label="Close media picker"></button>
      <section class="media-picker-sheet" aria-label="Recent media">
        <div class="media-picker-handle"></div>
        <button class="media-album-button" type="button">
          <span>Recents</span>
          <img src="${ASSETS.chatMedia.chevronDown}" alt="">
        </button>
        <div class="media-gallery-grid">
          ${mediaPickerCells()}
        </div>
        <div class="media-access-alert">
          <p>Change photo access to select more photos</p>
          <button type="button">Change</button>
        </div>
        <div class="media-send-row">
          <button type="button" disabled>Send</button>
        </div>
      </section>
    </div>
  `;
}

function chatActionRow(icon, label, action, danger = false) {
  return `
    <button class="chat-action-row ${danger ? "danger" : ""}" ${action} type="button">
      <span class="chat-action-icon">${svgIcon(icon)}</span>
      <span>${label}</span>
    </button>
  `;
}

function chatActionsMenuSheet() {
  const isFollowed = followedUserIds.has("maya");
  const followAction = isFollowed
    ? chatActionRow("userMinus", "Unfollow", 'data-chat-follow-toggle="unfollow"')
    : chatActionRow("userPlus", "Follow", 'data-chat-follow-toggle="follow"');
  const rows = conversationBlocked
    ? [
        chatActionRow("stop", "Unblock", "data-chat-unblock", true),
        chatActionRow("trash", "Delete Chat", "data-chat-delete", true),
      ]
    : [
        followAction,
        chatActionRow("copy", "Copy ID", "data-chat-copy"),
        chatActionRow("flag", "Report", "data-chat-report-start"),
        chatActionRow("stop", "Block", "data-chat-block", true),
        chatActionRow("trash", "Delete Chat", "data-chat-delete", true),
      ];

  return `
    <section class="chat-sheet chat-action-sheet ${conversationBlocked ? "blocked" : ""}" aria-label="Chat actions">
      <div class="chat-action-list">${rows.join("")}</div>
    </section>
  `;
}

function reportReasonSheet() {
  const hasReason = Boolean(selectedReportReason);
  return `
    <section class="chat-sheet report-reason-sheet" aria-label="Choose a reason">
      <div class="chat-sheet-handle"></div>
      <div class="report-sheet-content">
        <strong class="chat-sheet-title">Choose a reason</strong>
        <div class="report-reason-list">
          ${reportReasons.map((reason) => `
            <button class="report-reason-row ${selectedReportReason === reason ? "selected" : ""}" data-report-reason="${reason}" type="button">
              <span class="report-radio"></span>
              <span>${reason}</span>
            </button>
          `).join("")}
        </div>
        <div class="report-sheet-buttons">
          <button class="report-continue ${hasReason ? "active" : ""}" data-report-continue type="button" ${hasReason ? "" : "disabled"}>Continue</button>
          <button class="report-cancel" data-close-overlay type="button">Cancel</button>
        </div>
      </div>
    </section>
  `;
}

function reportThanksSheet() {
  return `
    <section class="chat-sheet report-thanks-sheet" aria-label="Thanks for your report">
      <div class="chat-sheet-handle"></div>
      <div class="report-thanks-copy">
        <strong class="chat-sheet-title">Thanks for your report</strong>
        <p>Your reporting helps make TopLive a better, safer, and more welcoming place for everyone; and it means a lot to us.</p>
      </div>
      <button class="report-block-option ${reportShouldBlock ? "enabled" : ""}" data-report-block-toggle type="button" aria-pressed="${reportShouldBlock}">
        <span>
          <strong>Block Abigail</strong>
          <small>you won’t be able to send direct messages or call each other</small>
        </span>
        <i class="ios-toggle"></i>
      </button>
      <button class="report-done" data-report-done type="button">Done</button>
    </section>
  `;
}

function chatActionsOverlay(view = "menu") {
  const sheet = view === "reasons"
    ? reportReasonSheet()
    : view === "thanks"
      ? reportThanksSheet()
      : chatActionsMenuSheet();
  return `
    <div class="phone-overlay chat-actions-overlay" data-chat-actions-view="${view}">
      <button class="overlay-scrim chat-actions-scrim" data-close-overlay type="button" aria-label="Close chat actions"></button>
      ${sheet}
    </div>
  `;
}

function callIdentity() {
  return `
    <div class="call-person">
      <strong>Elizabeth</strong>
      <span><i class="gender-mark"></i>26</span>
    </div>
  `;
}

function callChargeCopy() {
  return `
    <div class="call-charge">
      <span>52</span>
      <p>You will be charged [XXX] coins per minute</p>
    </div>
  `;
}

function callRequestScreen(type) {
  const incoming = type === "incoming";
  const bg = incoming ? ASSETS.calls.incomingBg : ASSETS.calls.outgoingBg;
  return `
    <div class="screen call-request-screen ${incoming ? "incoming-call" : "outgoing-call"}" style="--call-photo:url('${bg}')">
      ${statusBar("light")}
      <div class="call-top-fade">
        ${callChargeCopy()}
      </div>
      <div class="call-bottom-fade">
        ${callIdentity()}
        <div class="call-actions ${incoming ? "" : "single"}">
          <button class="decline" data-target="home" type="button" aria-label="${incoming ? "Decline call" : "Cancel call"}">${endCallIcon()}</button>
          ${incoming ? `<button class="accept" data-target="active-call" type="button" aria-label="Accept call"><img src="${ASSETS.icons.cardVideo}" alt=""></button>` : ""}
        </div>
      </div>
      ${incoming ? "" : '<span class="outgoing-auto-trigger" aria-hidden="true"></span>'}
      <div class="home-indicator light"></div>
    </div>
  `;
}

function outgoingScreen() {
  // Both organic and combat now use the avatar-bg outgoing layout.
  // Combat additionally shows the "gift required" bottom sheet after 1s.
  if (currentUserType === "organic" || currentUserType === "combat") {
    return outgoingOrganicScreen();
  }
  window.setTimeout(() => {
    if (document.querySelector("#phone .outgoing-call")) startOutgoingCallTimer();
  }, 0);
  return callRequestScreen("outgoing");
}

function pickActiveCallUser() {
  const cardUser = users.find((u) => u.id === selectedStoryUserId)
    || followerUsers.find((u) => u.id === selectedStoryUserId)
    || connectDeck.find((u) => u.id === selectedStoryUserId);
  const profile = currentStoryUser();
  const name = (cardUser && (cardUser.cardName || cardUser.name)) || (profile && (profile.profileName || profile.storyName || "").split(",")[0].trim()) || "Elizabeth";
  const age = (cardUser && (cardUser.cardAge || cardUser.age)) || profile.age || 28;
  const photo = (cardUser && (cardUser.image || (cardUser.photos && cardUser.photos[0])))
    || profile.image
    || ASSETS.calls.activeBg;
  const country = profile.country || "United States";
  // Connect deck entries have explicit gender, users/followers default to Female
  const gender = (cardUser && cardUser.gender) || (profile && profile.gender) || "Female";
  // Optional MP4 loop. Per-user override: cardUser.videoUrl. Falls back to a
  // shared "girl" portrait loop in web/assets/video/girl.mp4 (replace with a
  // real portrait clip — the sample shipped is a generic placeholder).
  const videoUrl = (cardUser && cardUser.videoUrl) || (profile && profile.videoUrl) || "assets/video/girl.mp4";
  return { name, age, photo, country, gender, videoUrl };
}

// Renders a "live" looping backdrop: <video> if URL given, otherwise an
// animated still image. Used in stories + active call bg.
function liveBackdrop({ photo, videoUrl, className = "" }) {
  if (videoUrl) {
    return `<video class="live-backdrop ${className}" src="${videoUrl}" autoplay loop muted playsinline poster="${photo}"></video>`;
  }
  return `<div class="live-backdrop live-backdrop-still ${className}" style="background-image:url('${photo}')"></div>`;
}

function genderSymbol(gender) {
  return gender === "Male" ? "♂" : "♀";
}

// 59-second countdown ring used on outgoing/incoming call screens (visual only).
// The animation is purely CSS (stroke-dashoffset keyframe); the number is
// ticked down each second via a setInterval bound to the ring element's life.
let callTimerInterval = null;
function callTimerRing(seconds = 59) {
  // Use --tl-color-colors-additional-istanbul100 inverted — match Figma white outline.
  return `
    <div class="call-timer" data-call-timer>
      <svg class="call-timer-ring" viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r="25" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
        <circle class="call-timer-progress" cx="28" cy="28" r="25" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-dasharray="157.08" stroke-dashoffset="0" transform="rotate(-90 28 28)"/>
      </svg>
      <span class="call-timer-value" data-call-timer-value>${seconds}</span>
    </div>
  `;
}

function clearCallTimer() {
  if (callTimerInterval) {
    window.clearInterval(callTimerInterval);
    callTimerInterval = null;
  }
}

function startCallTimer(duration = 59) {
  clearCallTimer();
  let remaining = duration;
  callTimerInterval = window.setInterval(() => {
    const el = document.querySelector("#phone [data-call-timer-value]");
    if (!el) {
      clearCallTimer();
      return;
    }
    remaining -= 1;
    if (remaining <= 0) {
      el.textContent = "0";
      clearCallTimer();
      return;
    }
    el.textContent = String(remaining);
  }, 1000);
}

function outgoingOrganicScreen() {
  const u = pickActiveCallUser();
  const isCombat = currentUserType === "combat";
  // Start the 59s visual countdown timer for this call
  window.setTimeout(() => {
    if (document.querySelector("#phone [data-call-timer]")) startCallTimer(59);
  }, 0);
  // Organic: auto-route to active call after 2s. Combat: show gift sheet after 1s.
  if (isCombat) {
    window.setTimeout(() => {
      if (document.querySelector("#phone .outgoing-organic")) openGiftRequiredSheet();
    }, 1000);
  } else {
    window.setTimeout(() => {
      if (document.querySelector("#phone .outgoing-organic")) routeTo("active-call");
    }, 2000);
  }
  return `
    <div class="screen outgoing-organic ${isCombat ? "outgoing-combat" : ""}" style="--call-photo:url('${u.photo}')">
      <div class="outgoing-organic-bg"></div>
      <div class="outgoing-organic-shade"></div>
      ${statusBar("light")}
      <div class="outgoing-organic-top">
        ${callTimerRing(59)}
      </div>
      <div class="outgoing-organic-meta">
        <h1>${u.name}</h1>
        <p><span class="call-gender-symbol">${genderSymbol(u.gender)}</span> ${u.age}</p>
      </div>
      <div class="outgoing-organic-end">
        <button class="outgoing-organic-end-btn" data-target="${callReturnScreen || "chat-empty"}" type="button" aria-label="End">
          ${endCallIcon()}
        </button>
      </div>
      <div class="home-indicator light"></div>
    </div>
  `;
}

function coinshopModalOverlay() {
  // Full-page CoinShop variant for the combat "no coins" flow.
  // Has a back-arrow (returns to the gift sheet) instead of bottom tabs.
  return `
    <div class="phone-overlay coinshop-modal-overlay">
      <section class="coinshop-modal-sheet" aria-label="Get Coins">
        ${statusBar()}
        <div class="modal-top coinshop-modal-top">
          <button class="icon-btn coinshop-modal-back" data-coinshop-modal-back type="button" aria-label="Back">${svgIcon("back")}</button>
          <strong>Get Coins</strong>
          ${balance("12468", false, { static: true, hidePlus: true })}
        </div>
        ${coinshopContent()}
        <div class="home-indicator"></div>
      </section>
    </div>
  `;
}

function openCoinshopModal() {
  const phone = document.getElementById("phone");
  if (phone.querySelector(".coinshop-modal-overlay")) return;
  phone.insertAdjacentHTML("beforeend", coinshopModalOverlay());
}

function openGiftRequiredSheet() {
  const phone = document.getElementById("phone");
  if (phone.querySelector(".gift-required-overlay")) return;
  phone.insertAdjacentHTML("beforeend", `
    <div class="phone-overlay gift-required-overlay">
      <button class="overlay-scrim gift-required-scrim" data-close-overlay type="button" aria-label="Dismiss"></button>
      <section class="gift-required-sheet" role="dialog">
        <div class="gift-required-handle"></div>
        <h3>Send a gift first</h3>
        <p>A gift is required to enter the call</p>
        <div class="gift-required-card">
          <div class="gift-required-card-left">
            <strong>Secret Key</strong>
            <span><span class="coin-dot"></span>120</span>
          </div>
          <img class="gift-required-card-icon" src="${ASSETS.gifts.secretKey}" alt="">
        </div>
        <button class="gift-required-send" data-gift-required-send type="button">Send gift and enter</button>
        <button class="gift-required-cancel" data-gift-required-cancel type="button">No, thanks</button>
      </section>
    </div>
  `);
}

function incomingScreen() {
  const u = pickActiveCallUser();
  window.setTimeout(() => {
    if (document.querySelector("#phone [data-call-timer]")) startCallTimer(59);
  }, 0);
  return `
    <div class="screen outgoing-organic incoming-call-screen" style="--call-photo:url('${u.photo}')">
      <div class="outgoing-organic-bg"></div>
      <div class="outgoing-organic-shade"></div>
      ${statusBar("light")}
      <div class="outgoing-organic-top">
        ${callTimerRing(59)}
      </div>
      <div class="outgoing-organic-meta">
        <h1>${u.name}</h1>
        <p><span class="call-gender-symbol">${genderSymbol(u.gender)}</span> ${u.age}</p>
      </div>
      <div class="outgoing-organic-end incoming-actions">
        <button class="outgoing-organic-end-btn" data-target="${callReturnScreen || "live"}" type="button" aria-label="Decline">
          ${endCallIcon()}
        </button>
        <button class="incoming-accept-btn" data-target="active-call" type="button" aria-label="Accept">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="3" y="6.5" width="13" height="11" rx="2.6"/>
            <path d="M16.5 10.4l4.2-2.4c.6-.4 1.3.1 1.3.8v6.4c0 .7-.7 1.2-1.3.8l-4.2-2.4z"/>
          </svg>
        </button>
      </div>
      <div class="home-indicator light"></div>
    </div>
  `;
}

function rateStars() {
  return [0, 1, 2, 3, 4].map((index) => `
    <img src="${index < 4 ? ASSETS.calls.starFilled : ASSETS.calls.starStroke}" alt="">
  `).join("");
}

function rateCoinPills() {
  return [200, 350, 1000, 3000].map((amount) => `
    <button type="button"><span class="coin-dot"></span>${amount}</button>
  `).join("");
}

function rateGiftCards() {
  const gifts = [
    { image: ASSETS.calls.rateGifts[0], price: 50 },
    { image: ASSETS.calls.rateGifts[1], price: 500, selected: true },
    { image: ASSETS.calls.rateGifts[2], price: 4000 },
  ];
  return gifts.map((gift) => `
    <button class="${gift.selected ? "selected" : ""}" type="button">
      <img src="${gift.image}" alt="">
      <small><span class="coin-dot"></span>${gift.price}</small>
    </button>
  `).join("");
}

function rateConversationScreen() {
  // Use whichever screen the user was on before the call as the rate bg,
  // so we DON'T jump them onto the Video Chat / matching screen at the end.
  // Default to Explore (Live cards behind) if the origin is unknown.
  const back = callReturnScreen && renderers[callReturnScreen]
    ? callReturnScreen
    : "explore";
  const u = pickActiveCallUser();
  return `
    <div class="screen rate-screen rate-screen-cards">
      <div class="rate-cards-bg">${renderers[back]()}</div>
      <div class="rate-scrim"></div>
      <section class="rate-sheet" aria-label="Rate Conversation">
        <div class="rate-handle"></div>
        <button class="rate-close" data-target="${back}" type="button" aria-label="Close">${svgIcon("close")}</button>
        <strong class="rate-title">Rate Conversation with</strong>
        <div class="rate-person">
          <img src="${u.photo}" alt="">
          <b>${u.name}</b>
          <div class="rate-stars">${rateStars()}</div>
        </div>
        <div class="rate-appreciation">
          <p>Show your appreciation for a great call</p>
          <div class="rate-coins">${rateCoinPills()}</div>
          <span>OR</span>
          <div class="rate-gifts">${rateGiftCards()}</div>
        </div>
        <button class="rate-send" data-target="${back}" type="button">Send</button>
        <div class="home-indicator"></div>
      </section>
    </div>
  `;
}

function conversationScreen() {
  return `
    <div class="screen white-screen conversation-screen ${conversationBlocked ? "blocked" : ""}">
      ${statusBar()}
      <div class="conversation-top">
        <button class="conversation-back" data-target="chats" type="button">${svgIcon("back")}</button>
        <button class="conversation-person" data-user-profile="abigail" type="button" aria-label="Open Abigail profile">
          <span class="conversation-avatar-wrap">
            ${avatar(ASSETS.avatars.abigail, "conversation-avatar")}
            <i></i>
          </span>
          <strong>Abigail, 26</strong>
        </button>
        <button class="green" ${conversationBlocked ? "disabled" : 'data-target="outgoing"'} type="button"><img src="${ASSETS.icons.cardVideo}" alt=""></button>
        <button class="conversation-more" data-overlay="chat-actions" type="button" aria-label="Chat actions">${svgIcon("more")}</button>
      </div>
      <div class="chat-body">
        <time>Yesterday</time>
        <div class="bubble outgoing">
          Sit tristique eu euismod lacus.
          <small>Эй, Эбигейл что ты делаешь?</small>
        </div>
        <div class="bubble incoming">
          Amet nisl laoreet nunc vitae sem. Sit donec consequat consectetur.
          <small>Эй, Эбигейл, что ты делаешь?</small>
        </div>
      </div>
      ${conversationBlocked ? `
        <section class="block-on-input" aria-label="Blocked chat">
          <div class="block-on-copy">
            <strong>You blocked Abigail</strong>
            <p>You can’t message or call this account unless you unblock them</p>
          </div>
          <div class="block-on-actions">
            <button class="unblock" data-chat-unblock type="button">Unblock</button>
            <button class="delete" data-chat-delete type="button">Delete Chat</button>
          </div>
        </section>
      ` : `
        <div class="conversation-composer">
          <div class="gift-strip">
            ${giftStripItems()}
          </div>
          <div class="message-bar">
            <button data-overlay="media-picker" type="button" aria-label="Open media">${svgIcon("image")}</button>
            <input value="" placeholder="Type Message..." aria-label="Type Message">
            <button class="gift-button" data-overlay="giftshop" type="button" aria-label="Open GiftShop">${giftXIcon()}</button>
          </div>
        </div>
      `}
      <div class="conversation-safe"></div>
      <div class="home-indicator"></div>
    </div>
  `;
}

function activeCallScreen() {
  const u = pickActiveCallUser();
  const bg = u.photo || ASSETS.calls.activeBg;
  // Organic scenario: simpler call (no cost timer warning, no offer pack)
  const isOrganic = currentUserType === "organic";
  return `
    <div class="screen call-screen active-call ${isOrganic ? "active-call-organic" : ""}" style="--call-photo:url('${bg}')">
      ${liveBackdrop({ photo: bg, videoUrl: u.videoUrl, className: "call-backdrop" })}
      ${statusBar("light")}
      <div class="call-top-controls">
        <button class="decline small" data-target="rate" type="button" aria-label="End call">${endCallIcon()}</button>
        <button class="round dark call-flag-btn" data-call-report type="button" aria-label="Report call">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 21V4"/>
            <path d="M6 4h11l-2.5 4 2.5 4H6z" fill="currentColor"/>
          </svg>
        </button>
      </div>
      ${isOrganic ? "" : `
        <div class="offer-float">
          <img class="offer-pack" src="${ASSETS.calls.activeOffer}" alt="">
          <strong>1050</strong>
          <small>$10.99</small>
          <span>00:50</span>
        </div>
      `}
      <div class="self-preview">
        ${ASSETS.calls.selfVideo
          ? `<video src="${ASSETS.calls.selfVideo}" autoplay loop muted playsinline poster="${ASSETS.calls.activeSelf}"></video>`
          : `<img src="${ASSETS.calls.activeSelf}" alt="">`
        }
        <div class="self-coins"><span class="coin-dot"></span><strong>${isOrganic ? "62" : "4930"}</strong></div>
        <span class="self-switch">${svgIcon("switchCamera")}</span>
      </div>
      ${isOrganic ? "" : `
        <div class="call-warning">
          <span class="call-warning-mark">TOP</span>
          <p>After 25 seconds, you will be charged 60 coins per minute.</p>
        </div>
      `}
      <div class="call-chat-overlay">
        <div class="call-chat-msg">
          <img class="call-chat-msg-avatar" src="${u.photo}" alt="">
          <span>👋 Greetings! 😎</span>
        </div>
        <div class="call-chat-msg">
          <img class="call-chat-msg-avatar" src="${ASSETS.avatars.username}" alt="">
          <span>👯 Salutations</span>
        </div>
        <div class="call-chat-typing">
          <img class="call-chat-msg-avatar" src="${u.photo}" alt="">
          <span class="call-chat-dots"><i></i><i></i><i></i></span>
        </div>
      </div>
      <div class="call-gifts">${giftStripItems()}</div>
      <div class="call-bottom-input">
        <div class="call-input-pill">
          <img class="call-input-avatar" src="${u.photo}" alt="">
          <span class="call-input-placeholder">Write ${u.name}QQ…</span>
          <button class="call-input-send" type="button" aria-label="Send">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M3.5 11.4l16.8-7.7c.6-.3 1.3.3 1 .9l-7.6 16.8c-.3.6-1.1.6-1.4 0L9 13.7l-5.5-1.4c-.6-.2-.6-1 0-.9z"/>
            </svg>
          </button>
        </div>
        <button class="call-input-gift" data-overlay="giftshop" type="button" aria-label="Open GiftShop">
          <img src="${ASSETS.icons.giftX}" alt="">
        </button>
      </div>
      <div class="home-indicator light"></div>
    </div>
  `;
}

// ------------------------------------------------------------------
// ONBOARDING FLOW (2026-05 update)
// Welcome -> Terms sheet -> Apple/Google signin -> IDFA -> Name ->
// Age -> Gender -> Avatar -> Gesture -> Interests -> Languages -> Yoti
// On completion: show "Verification completed" toast over Live.
// Replay: tap the "9:41" clock area in the status bar.
// ------------------------------------------------------------------

const ONBOARDING_STORAGE_KEY = "toplive:onboarded";

let onboardingStep = "welcome";
let onboardingSigninProvider = null;
let onboardingShowTermsSheet = false;
let onboardingShowTermsCancelModal = false;
let onboardingShowIdfaPrompt = false;
let onboardingNameValue = "";
let onboardingShowKeyboard = false;
let onboardingAvatarDataUrl = null;
let onboardingAvatarBusy = false;
let onboardingSelectedGender = "";
let onboardingInterests = new Set();
let onboardingLanguages = new Set(["English"]);
let onboardingLanguageSearch = "";
let onboardingShowVerificationToast = false;
let onboardingAge = { day: 18, month: 0, year: new Date().getFullYear() - 18 };

const onboardingInterestCategories = [
  { label: "Entertainment", items: [
    { id: "reading", emoji: "📚", label: "Reading" },
    { id: "gaming", emoji: "🎮", label: "Gaming" },
    { id: "painting", emoji: "🎨", label: "Painting" },
    { id: "movies", emoji: "🎬", label: "Movies" },
    { id: "music", emoji: "🎧", label: "Music" },
    { id: "karaoke", emoji: "🎤", label: "Karaoke" },
    { id: "photography", emoji: "📸", label: "Photography" },
    { id: "comics", emoji: "📖", label: "Comics" },
    { id: "dancing", emoji: "💃", label: "Dancing" },
  ]},
  { label: "Lifestyle", items: [
    { id: "camping", emoji: "🏕", label: "Camping" },
    { id: "meditation", emoji: "🧘", label: "Meditation" },
    { id: "shopping", emoji: "🛍", label: "Shopping" },
    { id: "travel", emoji: "🧳", label: "Travel" },
    { id: "gardening", emoji: "🌱", label: "Gardening" },
    { id: "fashion", emoji: "👗", label: "Fashion" },
    { id: "cooking", emoji: "🍳", label: "Cooking" },
    { id: "blogging", emoji: "📝", label: "Blogging" },
    { id: "wellness", emoji: "🧖", label: "Wellness" },
  ]},
  { label: "Sports & Outdoors", items: [
    { id: "soccer", emoji: "⚽", label: "Soccer" },
    { id: "basketball", emoji: "🏀", label: "Basketball" },
    { id: "tennis", emoji: "🎾", label: "Tennis" },
    { id: "cycling", emoji: "🚴", label: "Cycling" },
    { id: "swimming", emoji: "🏊", label: "Swimming" },
    { id: "running", emoji: "🏃", label: "Running" },
    { id: "yoga", emoji: "🧘‍♀️", label: "Yoga" },
    { id: "hiking", emoji: "🥾", label: "Hiking" },
    { id: "beach", emoji: "🌊", label: "Beach" },
  ]},
  { label: "Food & Drink", items: [
    { id: "coffee", emoji: "☕", label: "Coffee" },
    { id: "tea", emoji: "🍵", label: "Tea" },
    { id: "wine", emoji: "🍷", label: "Wine" },
    { id: "cocktails", emoji: "🍸", label: "Cocktails" },
    { id: "baking", emoji: "🧁", label: "Baking" },
    { id: "sushi", emoji: "🍣", label: "Sushi" },
    { id: "vegan", emoji: "🥗", label: "Vegan" },
  ]},
];

const onboardingLanguagesList = [
  "English", "Español", "Français", "Українська мова", "ภาษาไทย",
  "العربية", "Türkçe", "Русский", "Portuguese", "Deutsch",
  "Italiano", "日本語", "中文 (简体)", "中文 (繁體)", "한국어",
  "हिन्दी", "Bahasa Indonesia", "Tiếng Việt", "Polski", "Nederlands",
  "Svenska", "Suomi", "Norsk", "Dansk", "Čeština",
  "Magyar", "Română", "Ελληνικά", "עברית", "Filipino",
  "Bahasa Melayu",
];

const onboardingMonthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function tlLogo(size = "md") {
  // The small (navbar) variant uses the dark-wrapped Figma render; the large
  // (welcome) variant uses the flat colored icon.
  const src = size === "sm" ? "assets/onboarding/toplive-logo-sm.png" : "assets/onboarding/toplive-logo.png";
  return `<img class="tl-logo tl-logo-${size}" src="${src}" alt="TopLive">`;
}

function obAvatarSilhouette() {
  return `<svg viewBox="0 0 64 64" fill="#c5c6ca" aria-hidden="true">
    <circle cx="32" cy="24" r="10"/>
    <path d="M12 56c0-11 9-20 20-20s20 9 20 20"/>
  </svg>`;
}

function obIdfaCardIcon(type) {
  if (type === "offer") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/>
      <line x1="8" y1="16" x2="16" y2="8"/>
      <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
      <circle cx="15.5" cy="15.5" r="1.5" fill="currentColor"/>
    </svg>`;
  }
  // users
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="9" cy="9" r="3.4"/>
    <circle cx="17" cy="10" r="2.6"/>
    <path d="M3 18c0-3.3 2.7-6 6-6s6 2.7 6 6v1H3z"/>
    <path d="M14 14c2 0 3 0 4 1 1.5.8 2.5 2.2 3 4h-6c0-1.9-.4-3.6-1-5z"/>
  </svg>`;
}

function obBulletIcon(name) {
  const common = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const icons = {
    doc: `<svg ${common}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>`,
    age18: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><text x="12" y="17" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11">18</text></svg>`,
    mail: `<svg ${common}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`,
    hand: `<svg ${common}><path d="M9 11V6a2 2 0 0 1 4 0v5"/><path d="M13 11V5a2 2 0 0 1 4 0v7"/><path d="M17 12V7a2 2 0 0 1 4 0v8a6 6 0 0 1-6 6h-3a6 6 0 0 1-6-6v-3a2 2 0 0 1 4 0"/></svg>`,
    shield: `<svg ${common}><path d="M12 2l8 4v6c0 5-4 9-8 10-4-1-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/></svg>`,
    check: `<svg ${common}><circle cx="12" cy="12" r="10"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg>`,
    face: `<svg ${common}><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/><path d="M9 15c1 1 2 1.5 3 1.5s2-.5 3-1.5"/></svg>`,
    trash: `<svg ${common}><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/></svg>`,
  };
  return icons[name] || "";
}

function onboardingTopBar({ back = true } = {}) {
  return `
    <div class="ob-top">
      ${back ? `<button class="ob-back" data-ob-back type="button" aria-label="Back">${svgIcon("back")}</button>` : '<span></span>'}
      ${tlLogo("sm")}
      <span></span>
    </div>
  `;
}

function obWelcome() {
  return `
    <div class="ob-root ob-welcome">
      ${statusBar("light")}
      <div class="ob-welcome-top">
        <button class="ob-login-link" type="button">Log In</button>
      </div>
      <div class="ob-welcome-hero">
        ${tlLogo("lg")}
        <p class="ob-welcome-tagline">Discover Yourself</p>
      </div>
      <div class="ob-welcome-buttons">
        <button class="ob-signin-btn" data-ob-signin="apple" type="button">
          <span class="ob-signin-icon ob-signin-apple"></span>
          <span>Continue with Apple</span>
        </button>
        <button class="ob-signin-btn" data-ob-signin="google" type="button">
          <span class="ob-signin-icon ob-signin-google"></span>
          <span>Continue with Google</span>
        </button>
        <p class="ob-welcome-legal">
          By continuing, you agree to our <u>Terms of Service</u> and <u>Privacy Policy</u>.
        </p>
      </div>
      ${onboardingShowTermsSheet ? obTermsSheet() : ""}
      ${onboardingShowTermsCancelModal ? obTermsCancelModal() : ""}
    </div>
  `;
}

function obTermsSheet() {
  return `
    <div class="ob-sheet-backdrop"></div>
    <section class="ob-terms-sheet" role="dialog">
      <h2>Terms &amp; Policies</h2>
      <p class="ob-terms-intro">Welcome to TopLive! We treat your personal information and privacy with high standards.</p>
      <ul class="ob-terms-list">
        <li><span class="ob-terms-bullet">${obBulletIcon("doc")}</span><p>To better protect your information, please read through the <u>Terms of Services</u> and <u>Privacy Policy</u> carefully before you start using TopLive.</p></li>
        <li><span class="ob-terms-bullet">${obBulletIcon("age18")}</span><p>TopLive is only available to users who are over 18 years old. By proceeding, you confirm you have reached the legal age of majority.</p></li>
        <li><span class="ob-terms-bullet">${obBulletIcon("mail")}</span><p>If you have any questions about the terms, please contact us at <u>support@toplive.io</u></p></li>
      </ul>
      <button class="ob-primary" data-ob-terms="agree" type="button">Agree</button>
      <button class="ob-secondary-text" data-ob-terms="disagree" type="button">Disagree</button>
      <p class="ob-terms-footer">By tapping "Agree", you confirm that you have read and accepted the <u>Terms of Use</u> and the <u>Privacy Policy</u>, and confirm that you are at least 18 years old.</p>
    </section>
  `;
}

function obTermsCancelModal() {
  return `
    <div class="ob-alert-backdrop"></div>
    <div class="ob-alert" role="alertdialog">
      <p class="ob-alert-title">You must agree with our Terms &amp; Policies to use TopLive</p>
      <div class="ob-alert-actions">
        <button data-ob-terms-cancel="cancel" type="button" class="ob-alert-cancel">Cancel</button>
        <button data-ob-terms-cancel="disagree" type="button" class="ob-alert-disagree">Disagree</button>
      </div>
    </div>
  `;
}

function obSigninLoading(provider) {
  const label = provider === "apple" ? "Sign in with Apple ID" : "Sign in with Google";
  return `
    <div class="ob-root ob-signin-native">
      ${statusBar()}
      <div class="ob-native-sheet">
        <div class="ob-native-spinner"></div>
        <p>${label}…</p>
      </div>
    </div>
  `;
}

function obIdfa() {
  return `
    <div class="ob-root ob-step ob-idfa">
      ${statusBar()}
      ${onboardingTopBar()}
      <h1 class="ob-title">Allow TopLive to track your activity</h1>
      <p class="ob-subtitle">Your information will be safe — and will help us to</p>
      <div class="ob-idfa-cards">
        <div class="ob-idfa-card">
          <span class="ob-idfa-icon"><img src="assets/onboarding/idfa-discount.svg" alt=""></span>
          <p>Making you personalized offers and discounts</p>
        </div>
        <div class="ob-idfa-card">
          <span class="ob-idfa-icon"><img src="assets/onboarding/idfa-users.svg" alt=""></span>
          <p>Suggesting users that are more matched with you</p>
        </div>
      </div>
      <div class="ob-cta-stack ob-cta-stack-bottom">
        <button class="ob-primary" data-ob-action="idfa-continue" type="button">Continue</button>
        <p class="ob-tiny">Make changes in device settings at any time.<br>Read our <u>Privacy policy</u>.</p>
      </div>
      ${onboardingShowIdfaPrompt ? obIdfaPrompt() : ""}
    </div>
  `;
}

function obIdfaPrompt() {
  return `
    <div class="ob-alert-backdrop"></div>
    <div class="ob-alert ob-alert-idfa" role="alertdialog">
      <div class="ob-alert-icon"></div>
      <p class="ob-alert-title">Allow "TopLive" to track your activity across other companies' apps and websites?</p>
      <p class="ob-alert-desc">Your data will be used to deliver personalized ads to you.</p>
      <div class="ob-alert-stack">
        <button data-ob-idfa="ask-not" type="button" class="ob-alert-row">Ask App Not to Track</button>
        <button data-ob-idfa="allow" type="button" class="ob-alert-row ob-alert-row-strong">Allow</button>
      </div>
    </div>
  `;
}

function obName() {
  const canContinue = onboardingNameValue.trim().length > 0;
  return `
    <div class="ob-root ob-step ob-name ${onboardingShowKeyboard ? "ob-keyboard-open" : ""}" data-ob-tap-dismiss>
      ${statusBar()}
      ${onboardingTopBar()}
      <h1 class="ob-title">What is your name?</h1>
      <div class="ob-input-wrap">
        <input class="ob-input" id="ob-name-input" type="text" placeholder="Your name" value="${onboardingNameValue.replace(/"/g, "&quot;")}" autocomplete="off" data-ob-name-input>
      </div>
      <div class="ob-cta-stack ob-cta-stack-bottom">
        <button class="ob-primary ${canContinue ? "" : "is-disabled"}" data-ob-action="name-continue" type="button" ${canContinue ? "" : "disabled"}>Continue</button>
      </div>
      ${onboardingShowKeyboard ? obFakeKeyboard() : ""}
    </div>
  `;
}

function obFakeKeyboard() {
  const rows = [
    "QWERTYUIOP",
    "ASDFGHJKL",
    "ZXCVBNM",
  ];
  return `
    <div class="ob-keyboard" data-ob-stop-dismiss>
      <div class="ob-keyboard-suggest">${(onboardingNameValue || "Patrick Stul").trim()}</div>
      ${rows.map((r, ri) => `
        <div class="ob-keyboard-row">
          ${ri === 2 ? '<button class="ob-key ob-key-mod" data-ob-key-shift type="button">⇧</button>' : ""}
          ${[...r].map((c) => `<button class="ob-key" data-ob-key="${c}" type="button">${c}</button>`).join("")}
          ${ri === 2 ? '<button class="ob-key ob-key-mod" data-ob-key-bs type="button">⌫</button>' : ""}
        </div>
      `).join("")}
      <div class="ob-keyboard-row ob-keyboard-row-bot">
        <button class="ob-key ob-key-wide-sm" type="button">123</button>
        <button class="ob-key ob-key-space" data-ob-key=" " type="button">space</button>
        <button class="ob-key ob-key-wide-sm" type="button">return</button>
      </div>
    </div>
  `;
}

function obAge() {
  const ageStr = `${onboardingAge.day} ${onboardingMonthNames[onboardingAge.month]} ${onboardingAge.year}`;
  return `
    <div class="ob-root ob-step ob-age">
      ${statusBar()}
      ${onboardingTopBar()}
      <h1 class="ob-title">When is your birthday?</h1>
      <div class="ob-input-wrap ob-input-static">${ageStr}</div>
      <p class="ob-helper">You must be at least 18 years old to use our app</p>
      <div class="ob-cta-stack ob-cta-stack-bottom">
        <button class="ob-primary" data-ob-action="age-continue" type="button">Continue</button>
      </div>
      ${obAgePicker()}
    </div>
  `;
}

function obAgePicker() {
  const today = new Date();
  const maxYear = today.getFullYear() - 18;
  const minYear = maxYear - 80;
  const years = [];
  for (let y = maxYear; y >= minYear; y--) years.push(y);
  const days = [];
  for (let d = 1; d <= 31; d++) days.push(d);
  const wheelItems = (list, current, key) => list.map((v) => `<button class="ob-wheel-item ${v === current ? "is-active" : ""}" data-ob-wheel="${key}" data-value="${v}" type="button">${typeof v === "number" && key === "month" ? onboardingMonthNames[v - 1] : v}</button>`).join("");
  return `
    <div class="ob-wheel-picker">
      <div class="ob-wheel-bar">
        <button class="ob-wheel-save" data-ob-action="age-save" type="button">Save</button>
      </div>
      <div class="ob-wheel-mask">
        <div class="ob-wheel-line"></div>
        <div class="ob-wheel-col" data-ob-wheel-col="day">${wheelItems(days, onboardingAge.day, "day")}</div>
        <div class="ob-wheel-col" data-ob-wheel-col="month">${onboardingMonthNames.map((m, i) => `<button class="ob-wheel-item ${i === onboardingAge.month ? "is-active" : ""}" data-ob-wheel="month" data-value="${i}" type="button">${m}</button>`).join("")}</div>
        <div class="ob-wheel-col" data-ob-wheel-col="year">${wheelItems(years, onboardingAge.year, "year")}</div>
      </div>
    </div>
  `;
}

function obGender() {
  return `
    <div class="ob-root ob-step ob-gender">
      ${statusBar()}
      ${onboardingTopBar()}
      <h1 class="ob-title">What is your gender?</h1>
      <div class="ob-gender-grid">
        <button class="ob-gender-card ${onboardingSelectedGender === "male" ? "is-selected" : ""}" data-ob-gender="male" type="button">
          <img class="ob-gender-avatar" src="assets/onboarding/gender-male.png" alt="">
          <span class="ob-gender-label">Male</span>
          ${onboardingSelectedGender === "male" ? '<span class="ob-gender-check">✓</span>' : ""}
        </button>
        <button class="ob-gender-card ${onboardingSelectedGender === "female" ? "is-selected" : ""}" data-ob-gender="female" type="button">
          <img class="ob-gender-avatar" src="assets/onboarding/gender-female.png" alt="">
          <span class="ob-gender-label">Female</span>
          ${onboardingSelectedGender === "female" ? '<span class="ob-gender-check">✓</span>' : ""}
        </button>
      </div>
      <div class="ob-cta-stack ob-cta-stack-bottom">
        <button class="ob-primary ${onboardingSelectedGender ? "" : "is-disabled"}" data-ob-action="gender-continue" type="button" ${onboardingSelectedGender ? "" : "disabled"}>Continue</button>
      </div>
    </div>
  `;
}

function obAvatar(done = false) {
  const hasPhoto = Boolean(onboardingAvatarDataUrl);
  const title = done ? "Nice! Looks perfect." : "Let’s upload a photo!";
  const subtitle = "Only real photo can be used to verify an account. It would be visible on your profile.";
  return `
    <div class="ob-root ob-step ob-avatar">
      ${statusBar()}
      ${onboardingTopBar()}
      <h1 class="ob-title">${title}</h1>
      <p class="ob-subtitle">${subtitle}</p>
      <div class="ob-avatar-wrap">
        <label class="ob-avatar-circle" tabindex="0">
          ${hasPhoto
            ? `<img class="ob-avatar-photo" src="${onboardingAvatarDataUrl}" alt="Your photo">`
            : `<img class="ob-avatar-placeholder" src="assets/onboarding/avatar-placeholder.png" alt="">`
          }
          <span class="ob-avatar-cam"><img src="assets/onboarding/avatar-camera.svg" alt=""></span>
          <input type="file" accept="image/*" capture="user" data-ob-avatar-file hidden>
        </label>
        ${onboardingAvatarBusy ? '<div class="ob-avatar-busy"></div>' : ""}
      </div>
      <div class="ob-cta-stack ob-cta-stack-bottom">
        <button class="ob-primary ${hasPhoto ? "" : "is-disabled"}" data-ob-action="${done ? "avatar-done" : "avatar-continue"}" type="button" ${hasPhoto ? "" : "disabled"}>${done ? "Done" : "Continue"}</button>
        <button class="ob-skip" data-ob-action="avatar-skip" type="button">Skip</button>
      </div>
    </div>
  `;
}

function obGesture() {
  return `
    <div class="ob-root ob-step ob-gesture">
      ${statusBar()}
      <img class="ob-gesture-illu" src="assets/onboarding/gesture-ill.png" alt="">
      <h1 class="ob-title ob-title-center">Get verified to be seen</h1>
      <p class="ob-subtitle ob-subtitle-center">Verification helps keep the community safe and makes your profile visible to others. It only takes a minute.</p>
      <ul class="ob-bullets">
        <li><span class="ob-bullet-icon">${obBulletIcon("hand")}</span><p>Take a quick photo in the pose we show you</p></li>
        <li><span class="ob-bullet-icon">${obBulletIcon("shield")}</span><p>Your photo is reviewed by our moderation team only. You can find more details about how we process your data in our <u>Privacy Policy</u></p></li>
        <li><span class="ob-bullet-icon">${obBulletIcon("check")}</span><p>Once approved, your profile becomes visible to other users</p></li>
      </ul>
      <p class="ob-tiny ob-tiny-center">These photos are deleted immediately after verification — not shown on your profile</p>
      <p class="ob-tiny ob-tiny-center">You can verify later in Profile Section</p>
      <div class="ob-cta-stack ob-cta-stack-bottom">
        <button class="ob-primary" data-ob-action="gesture-verify" type="button">Verify now</button>
        <button class="ob-skip" data-ob-action="gesture-skip" type="button">Skip</button>
      </div>
    </div>
  `;
}

function obInterests() {
  const selected = onboardingInterests.size;
  const canSave = selected > 0;
  return `
    <div class="ob-root ob-step ob-interests">
      ${statusBar()}
      ${onboardingTopBar()}
      <h1 class="ob-title ob-title-center ob-title-md">Interests</h1>
      <p class="ob-subtitle ob-subtitle-center">Interests help us match you with like-minded people. They’ll appear on your profile.</p>
      <div class="ob-list-scroll">
        ${onboardingInterestCategories.map((cat) => `
          <div class="ob-chip-section">
            <p class="ob-chip-section-label">${cat.label}</p>
            <div class="ob-chip-grid">
              ${cat.items.map((it) => {
                const isSel = onboardingInterests.has(it.id);
                const disabled = !isSel && selected >= 5;
                return `<button class="ob-chip ${isSel ? "is-selected" : ""} ${disabled ? "is-locked" : ""}" data-ob-interest="${it.id}" type="button" ${disabled ? "disabled" : ""}>${it.emoji} ${it.label}</button>`;
              }).join("")}
            </div>
          </div>
        `).join("")}
      </div>
      <div class="ob-cta-stack ob-cta-stack-bottom ob-cta-stack-blur">
        <button class="ob-primary ${canSave ? "" : "is-disabled"}" data-ob-action="interests-save" type="button" ${canSave ? "" : "disabled"}>Save${selected ? ` <span class="ob-count">${selected}/5</span>` : ""}</button>
        <button class="ob-skip" data-ob-action="interests-skip" type="button">Skip</button>
      </div>
    </div>
  `;
}

function obLanguages() {
  const q = onboardingLanguageSearch.trim().toLowerCase();
  const list = q ? onboardingLanguagesList.filter((l) => l.toLowerCase().includes(q)) : onboardingLanguagesList;
  const selected = onboardingLanguages.size;
  const canSave = selected > 0;
  return `
    <div class="ob-root ob-step ob-languages">
      ${statusBar()}
      ${onboardingTopBar()}
      <h1 class="ob-title ob-title-center ob-title-md">Select your Preferred Language</h1>
      <p class="ob-subtitle ob-subtitle-center">Meet friends who speak your selected languages (up to 5)</p>
      <div class="ob-search">
        <span class="ob-search-icon">${svgIcon("search")}</span>
        <input type="text" placeholder="Search" data-ob-lang-search value="${onboardingLanguageSearch.replace(/"/g, "&quot;")}">
      </div>
      <div class="ob-list-scroll ob-lang-list">
        ${list.map((lang) => {
          const isSel = onboardingLanguages.has(lang);
          const disabled = !isSel && selected >= 5;
          return `<button class="ob-lang-row ${isSel ? "is-selected" : ""}" data-ob-language="${lang}" type="button" ${disabled ? "disabled" : ""}>
            <span class="ob-lang-radio"></span>
            <span class="ob-lang-name">${lang}</span>
          </button>`;
        }).join("")}
      </div>
      <div class="ob-cta-stack ob-cta-stack-bottom ob-cta-stack-blur">
        <button class="ob-primary ${canSave ? "" : "is-disabled"}" data-ob-action="languages-save" type="button" ${canSave ? "" : "disabled"}>Save${selected ? ` <span class="ob-count">${selected}/5</span>` : ""}</button>
        <button class="ob-skip" data-ob-action="languages-skip" type="button">Skip</button>
      </div>
    </div>
  `;
}

function obYoti() {
  return `
    <div class="ob-root ob-step ob-yoti">
      ${statusBar()}
      <button class="ob-yoti-close" data-ob-action="yoti-close" type="button" aria-label="Close">${svgIcon("close")}</button>
      <div class="ob-yoti-illu"><img src="assets/onboarding/yoti-ill.png" alt=""></div>
      <h1 class="ob-title">Verify your age with Yoti</h1>
      <p class="ob-subtitle">Yoti is our partner service for age verification in TopLive.</p>
      <ul class="ob-bullets">
        <li><span class="ob-bullet-icon">${obBulletIcon("face")}</span><p>You’ll receive simple instructions to take a photo of your face.</p></li>
        <li><span class="ob-bullet-icon">${obBulletIcon("trash")}</span><p>Yoti only confirms your age and deletes the photo right away.</p></li>
        <li><span class="ob-bullet-icon">${obBulletIcon("shield")}</span><p>If everything is confirmed, you’ll instantly unlock additional services.</p></li>
      </ul>
      <div class="ob-cta-stack ob-cta-stack-bottom">
        <button class="ob-primary" data-ob-action="yoti-agree" type="button">Agree and continue</button>
        <p class="ob-tiny">By tapping "Agree and continue" above, you confirm that you are at least eighteen (18) years old, have read our <u>Privacy Policy</u> and <u>Terms of Use</u>, and understand how your personal data will be processed during the age-verification procedure.</p>
      </div>
    </div>
  `;
}

function obYotiLoading() {
  return `
    <div class="ob-root ob-yoti-loading">
      ${statusBar("light")}
      <div class="ob-yoti-loading-inner">
        <div class="ob-yoti-spinner"></div>
        <p>Verifying with Yoti…</p>
      </div>
    </div>
  `;
}

function onboardingScreen() {
  switch (onboardingStep) {
    case "welcome": return obWelcome();
    case "apple-loading": return obSigninLoading("apple");
    case "google-loading": return obSigninLoading("google");
    case "idfa": return obIdfa();
    case "name": return obName();
    case "age": return obAge();
    case "gender": return obGender();
    case "avatar": return obAvatar(false);
    case "avatar-done": return obAvatar(true);
    case "gesture": return obGesture();
    case "interests": return obInterests();
    case "languages": return obLanguages();
    case "yoti": return obYoti();
    case "yoti-loading": return obYotiLoading();
    default: return obWelcome();
  }
}

function setOnboardingStep(step, opts = {}) {
  onboardingStep = step;
  if (opts.clearKeyboard) onboardingShowKeyboard = false;
  if (currentScreen === "onboarding") {
    const phone = document.getElementById("phone");
    phone.innerHTML = onboardingScreen();
    setupOnboardingFocus();
  } else {
    routeTo("onboarding");
  }
}

function setupOnboardingFocus() {
  if (onboardingStep === "name") {
    const input = document.getElementById("ob-name-input");
    if (input && onboardingShowKeyboard) {
      // Don't autofocus on iOS browser (avoid double keyboards); just visual.
    }
  }
}

function nextOnboardingFromName() {
  if (!onboardingNameValue.trim()) return;
  setOnboardingStep("age", { clearKeyboard: true });
}

function completeOnboarding() {
  try { window.localStorage.setItem(ONBOARDING_STORAGE_KEY, "1"); } catch (_) {}
  onboardingShowVerificationToast = true;
  routeTo("live");
  showVerificationToast();
}

function showVerificationToast() {
  if (!onboardingShowVerificationToast) return;
  const phone = document.getElementById("phone");
  if (!phone || phone.querySelector(".ob-completion-overlay")) return;
  phone.insertAdjacentHTML("beforeend", `
    <div class="ob-completion-overlay">
      <div class="ob-completion-scrim"></div>
      <div class="ob-completion-card">
        <strong>Verification completed</strong>
        <p>All done! You now have full access to the app.</p>
        <button class="ob-completion-cta" data-ob-completion-dismiss type="button">Got it</button>
      </div>
    </div>
  `);
}

function updateScenarioSwitch() {
  // Show the scenario switch only when the user is past the onboarding flow.
  const sw = document.querySelector(".scenario-switch");
  if (!sw) return;
  const hide = currentScreen === "onboarding";
  sw.toggleAttribute("hidden", hide);
  sw.querySelectorAll(".scenario-switch-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.scenario === currentUserType);
  });
}

function switchScenario(next) {
  if (next !== "organic" && next !== "combat") return;
  currentUserType = next;
  try { window.localStorage.setItem(SCENARIO_STORAGE_KEY, next); } catch (_) {}
  // Reset per-scenario state so the flow feels fresh
  conversationText = "";
  // Force a silent reload to Live regardless of current screen, so the user
  // always lands on the same scenario entry point. Bypass routeTo's same-screen
  // short-circuit by clearing currentScreen first.
  const phone = document.getElementById("phone");
  if (currentScreen === "live") {
    // Already on Live: just re-render so any scenario-dependent UI updates
    phone.innerHTML = renderers.live();
    updateScenarioSwitch();
  } else {
    currentScreen = "";
    routeTo("live");
  }
}

function resetOnboarding() {
  onboardingStep = "welcome";
  onboardingSigninProvider = null;
  onboardingShowTermsSheet = false;
  onboardingShowTermsCancelModal = false;
  onboardingShowIdfaPrompt = false;
  onboardingNameValue = "";
  onboardingShowKeyboard = false;
  onboardingAvatarDataUrl = null;
  onboardingAvatarBusy = false;
  onboardingSelectedGender = "";
  onboardingInterests = new Set();
  onboardingLanguages = new Set(["English"]);
  onboardingLanguageSearch = "";
  onboardingShowVerificationToast = false;
  const yearNow = new Date().getFullYear();
  onboardingAge = { day: 18, month: 0, year: yearNow - 18 };
  try { window.localStorage.removeItem(ONBOARDING_STORAGE_KEY); } catch (_) {}
}

// ------------------------------------------------------------------
// New screens (2026-05 update): Live / Explore / Connect / Crush / Profile V2
// ------------------------------------------------------------------

const liveCards = [
  { id: "luna",   name: "Megan",   age: 24, image: ASSETS.avatars.luna,   verified: true,  pills: ["🎬 Movies", "🏕 Camping"], status: "live" },
  { id: "maya",   name: "Abigail", age: 27, image: ASSETS.avatars.maya,                    pills: ["🎤 Karaoke", "🧘 Meditation"], status: "live" },
  { id: "aria",   name: "Olivia",  age: 25, image: ASSETS.avatars.aria,                    pills: ["📸 Photography", "🍳 Cooking"], status: "live" },
  { id: "nika",   name: "Megan",   age: 23, image: ASSETS.avatars.nika,                    pills: ["💃 Dancing", "👗 Fashion"], status: "live" },
  { id: "sofia",  name: "Megan",   age: 20, image: ASSETS.avatars.sofia,                   pills: [], status: "off" },
  { id: "elena",  name: "Quack_4", age: 21, image: ASSETS.avatars.elena,                   pills: [], status: "off" },
  { id: "kira",   name: "Rayna",   age: 25, image: ASSETS.avatars.kira,   verified: true,  pills: ["☕ Coffee", "🎬 Movies"], status: "live" },
  { id: "abigail", name: "Megan",  age: 22, image: ASSETS.avatars.abigail, verified: true, pills: ["📸 Photography"], status: "live" },
];

const exploreCards = [
  { id: "luna",    name: "Megan",   age: 24, image: ASSETS.avatars.luna,    verified: true,  pills: ["🎬 Movies", "🏕 Camping"] },
  { id: "maya",    name: "Abigail", age: 27, image: ASSETS.avatars.maya,    verified: true,  pills: ["🎤 Karaoke", "🧘 Meditation"] },
  { id: "aria",    name: "Olivia",  age: 25, image: ASSETS.avatars.aria,    verified: true,  pills: ["📸 Photography", "🍳 Cooking"] },
  { id: "nika",    name: "Megan",   age: 23, image: ASSETS.avatars.nika,    verified: true,  pills: ["💃 Dancing", "👗 Fashion"] },
  { id: "sofia",   name: "Megan",   age: 20, image: ASSETS.avatars.sofia,                    pills: ["☕ Coffee", "🎬 Movies"] },
  { id: "elena",   name: "Quack_4", age: 21, image: ASSETS.avatars.elena,                    pills: ["📸 Photography"] },
  { id: "abigail", name: "Megan",   age: 22, image: ASSETS.avatars.abigail,  verified: true, pills: ["🏕 Camping", "🚴 Cycling"] },
  { id: "olivia",  name: "Abigail", age: 26, image: ASSETS.avatars.olivia,                   pills: ["🎬 Movies", "☕ Coffee"] },
];

const connectDeck = [
  {
    id: "alisia", name: "Alisia", age: 29, country: "Argentina", gender: "Female",
    photos: [ASSETS.liveFlow.connectCard, ASSETS.liveFlow.profileV2Photo, ASSETS.figmaProfile.photo, ASSETS.avatars.luna, ASSETS.avatars.maya],
    bio: "The sun dipped below the horizon, casting golden hues across the ocean. A soft breeze rustled the palm leaves.",
    commonInterests: ["🎬 Movies", "🏕 Camping"],
    pills: ["🎬 Movies", "🏕 Camping", "⚽ Soccer", "🏊 Swimming", "☕ Coffee"],
    languages: ["English", "Українська мова", "Français"],
    status: "Online",
  },
  {
    id: "maya-c", name: "Abigail", age: 27, country: "Argentina", gender: "Female",
    photos: [ASSETS.avatars.maya, ASSETS.avatars.abigail, ASSETS.avatars.olivia, ASSETS.avatars.elena, ASSETS.avatars.kira],
    bio: "Warm evenings, slow playlists, and a soft breeze on the balcony before bed.",
    commonInterests: ["🎤 Karaoke"],
    pills: ["🎤 Karaoke", "🧘 Meditation", "☕ Coffee"],
    languages: ["English", "Español"],
    status: "Online",
  },
  {
    id: "olivia-c", name: "Olivia", age: 25, country: "Thailand", gender: "Female",
    photos: [ASSETS.avatars.olivia, ASSETS.avatars.sofia, ASSETS.avatars.nika, ASSETS.avatars.clara, ASSETS.avatars.vera],
    bio: "Street food, late-night walks, and quiet morning playlists.",
    commonInterests: ["📸 Photography"],
    pills: ["📸 Photography", "🍳 Cooking", "🌊 Beach"],
    languages: ["English", "ภาษาไทย"],
    status: "Online",
  },
  {
    id: "claire-c", name: "Claire", age: 24, country: "France", gender: "Female",
    photos: [ASSETS.avatars.clara, ASSETS.avatars.nika, ASSETS.avatars.vera, ASSETS.avatars.aria, ASSETS.avatars.megan],
    bio: "Cafés, indie cinema, slow Paris evenings, and a good book before bed.",
    commonInterests: ["☕ Coffee", "🎬 Movies"],
    pills: ["☕ Coffee", "🎬 Movies", "📚 Reading", "🚴 Cycling"],
    languages: ["English", "Français"],
    status: "Online",
  },
  {
    id: "sophie-c", name: "Sophie", age: 26, country: "Germany", gender: "Female",
    photos: [ASSETS.avatars.vera, ASSETS.avatars.megan, ASSETS.avatars.elena, ASSETS.avatars.clara, ASSETS.avatars.luna],
    bio: "Forest hikes, fresh bread, vinyl records, and unhurried weekends.",
    commonInterests: ["🥾 Hiking"],
    pills: ["🥾 Hiking", "🎧 Music", "🍳 Cooking", "🏕 Camping"],
    languages: ["English", "Deutsch", "Polski"],
    status: "Online",
  },
];

let connectCardPhotoIndex = 0;

const FILTER_ICON_SVG = `<svg class="filter-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="10" cy="6" r="2.4" fill="currentColor"/><circle cx="16" cy="12" r="2.4" fill="currentColor"/><circle cx="8" cy="18" r="2.4" fill="currentColor"/></svg>`;

const LIVE_CAM_SVG = `<svg class="live-cam-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="6.5" width="13" height="11" rx="2.6"/><path d="M16.5 10.4l4.2-2.4c.6-.4 1.3.1 1.3.8v6.4c0 .7-.7 1.2-1.3.8l-4.2-2.4z"/></svg>`;

function liveCard(card) {
  const verified = card.verified ? `<span class="user-verify">${svgIcon("verified")}</span>` : "";
  if (card.status === "off") {
    return `
      <article class="live-card live-card-off" data-story-user="${card.id}" style="--photo:url('${card.image}')">
        <div class="live-card-shade"></div>
        <div class="live-card-top">
          <button class="live-card-name" data-user-profile="${card.id}" data-profile-variant="v2" type="button"><strong>${card.name}, ${card.age}</strong>${verified}</button>
          <span class="live-card-pill">${LIVE_CAM_SVG}<span>Live</span></span>
        </div>
        <div class="live-card-actions">
          <button type="button" class="live-card-cta-ghost" data-live-chat="${card.id}" aria-label="Chat with ${card.name}"><img src="${ASSETS.icons.cardChat}" alt=""></button>
          <button type="button" class="live-card-cta-video" data-target="outgoing" aria-label="Call ${card.name}"><img src="${ASSETS.icons.cardVideo}" alt=""></button>
        </div>
      </article>
    `;
  }
  return `
    <article class="live-card" data-story-user="${card.id}" style="--photo:url('${card.image}')">
      <div class="live-card-shade"></div>
      <div class="live-card-top">
        <span class="live-card-name"><strong>${card.name}, ${card.age}</strong>${verified}</span>
        <span class="live-card-pill">${LIVE_CAM_SVG}<span>Live</span></span>
      </div>
      <div class="live-card-pills">
        ${card.pills.map((p) => `<span>${p}</span>`).join("")}
      </div>
    </article>
  `;
}

function liveScreen() {
  return `
    <div class="screen white-screen live-screen">
      ${statusBar()}
      ${topBar({ title: "Live", amount: "12468" })}
      <div class="live-grid-scroll">
        <div class="live-grid">
          ${liveCards.map(liveCard).join("")}
        </div>
      </div>
      <button class="start-live-cta" type="button" aria-label="Start Live">
        ${svgIcon("videoFilled")}<span>Start Live</span>
      </button>
      ${bottomTabs("live")}
      <div class="home-indicator"></div>
    </div>
  `;
}

function exploreCard(card) {
  const verified = card.verified ? `<span class="user-verify">${svgIcon("verified")}</span>` : "";
  const followed = followedUserIds.has(card.id);
  const actions = followed
    ? `<button type="button" class="explore-say-hi" data-live-chat="${card.id}"><span class="explore-say-hi-emoji">👋</span><span>Say Hi!</span></button>`
    : `
        <button type="button" class="explore-follow" data-follow-user="${card.id}">Follow</button>
        <button type="button" class="explore-wave" data-live-chat="${card.id}" aria-label="Wave">🖐</button>
      `;
  return `
    <article class="explore-card" data-story-user="${card.id}" style="--photo:url('${card.image}')">
      <div class="explore-card-shade"></div>
      <div class="explore-card-top">
        <button class="explore-card-name" data-user-profile="${card.id}" data-profile-variant="v2" type="button"><strong>${card.name}, ${card.age}</strong>${verified}</button>
      </div>
      <div class="explore-card-pills">
        ${card.pills.map((p) => `<span>${p}</span>`).join("")}
      </div>
      <div class="explore-card-actions">${actions}</div>
    </article>
  `;
}

function exploreScreen() {
  return `
    <div class="screen white-screen explore-screen">
      ${statusBar()}
      ${topBar({ amount: "12468" })}
      <div class="explore-segment-row">
        <div class="explore-segment">
          <button class="${currentExploreTab === "explore" ? "active" : ""}" data-explore-tab="explore" type="button">Explore</button>
          <button class="${currentExploreTab === "connect" ? "active" : ""}" data-target="connect" type="button">Connect</button>
        </div>
        <button class="explore-filter" data-overlay="explore-filters" type="button" aria-label="Filters">
          ${FILTER_ICON_SVG}
          <em>3</em>
        </button>
      </div>
      <div class="explore-grid-scroll">
        <div class="explore-grid">
          ${exploreCards.map(exploreCard).join("")}
        </div>
      </div>
      ${bottomTabs("lounge")}
      <div class="home-indicator"></div>
    </div>
  `;
}

function buildConnectCardMarkup(card, photoIndex, opts = {}) {
  const photos = card.photos || [card.image];
  const photo = photos[photoIndex % photos.length] || photos[0];
  const segments = photos.map((_, i) => `<i class="${i === photoIndex % photos.length ? "is-active" : ""}"></i>`).join("");
  const interactive = opts.interactive !== false;
  return `
    <article class="connect-card ${opts.behind ? "is-behind" : ""}" style="--photo:url('${photo}')" ${interactive ? "data-connect-card" : ""}>
      <div class="connect-card-progress">${segments}</div>
      <div class="connect-card-header">
        ${interactive
          ? `<button class="connect-card-name-row" data-user-profile="${card.id}" data-profile-variant="v2" type="button">
              <strong>${card.name}, ${card.age}</strong>
              <span class="country-flag"></span>
              <span class="user-verify">${svgIcon("verified")}</span>
            </button>`
          : `<span class="connect-card-name-row">
              <strong>${card.name}, ${card.age}</strong>
              <span class="country-flag"></span>
              <span class="user-verify">${svgIcon("verified")}</span>
            </span>`
        }
        <span class="connect-card-status"><i></i>${card.status}</span>
      </div>
      <div class="connect-card-common">
        <small>Common Interests</small>
        <div class="connect-card-common-row">
          ${card.commonInterests.map((p) => `<span>${p}</span>`).join("")}
        </div>
      </div>
      <div class="connect-card-bottom">
        <p class="connect-card-bio">${card.bio} <button type="button">more</button></p>
        <button class="connect-card-translate" type="button">See translation</button>
        <div class="connect-card-pills">
          ${card.pills.map((p) => `<span>${p}</span>`).join("")}
        </div>
        <div class="connect-card-languages">
          <small>Languages</small>
          <div>${card.languages.map((p) => `<span>${p}</span>`).join("")}</div>
        </div>
      </div>
      ${interactive ? `
        <span class="connect-drag-indicator left" data-drag-indicator="left">${svgIcon("close")}</span>
        <span class="connect-drag-indicator right" data-drag-indicator="right">${svgIcon("plus")}</span>
      ` : ""}
    </article>
  `;
}

function connectScreen() {
  const total = connectDeck.length;
  const index = ((connectCardIndex % total) + total) % total;
  const nextIndex = (index + 1) % total;
  const card = connectDeck[index];
  const nextCard = connectDeck[nextIndex];
  return `
    <div class="screen white-screen connect-screen">
      ${statusBar()}
      ${topBar({ amount: "12468" })}
      <div class="explore-segment-row">
        <div class="explore-segment">
          <button data-target="explore" type="button">Explore</button>
          <button class="active" data-explore-tab="connect" type="button">Connect</button>
        </div>
        <button class="explore-filter" data-overlay="explore-filters" type="button" aria-label="Filters">
          ${FILTER_ICON_SVG}
          <em>3</em>
        </button>
      </div>
      <div class="connect-card-wrap">
        ${buildConnectCardMarkup(nextCard, 0, { interactive: false, behind: true })}
        ${buildConnectCardMarkup(card, connectCardPhotoIndex, { interactive: true })}
        <div class="connect-overlay" data-connect-overlay hidden>
          <span class="connect-overlay-circle" data-connect-overlay-icon>${svgIcon("close")}</span>
          <p class="connect-overlay-label" data-connect-overlay-label>Swipe left to pass</p>
        </div>
      </div>
      ${bottomTabs("lounge")}
      <div class="home-indicator"></div>
    </div>
  `;
}

function crushScreen() {
  const total = connectDeck.length;
  const index = ((connectCardIndex % total) + total) % total;
  const card = connectDeck[index];
  return `
    <div class="screen crush-screen" style="--crush-photo:url('${ASSETS.liveFlow.crushBg}')">
      <div class="crush-shade"></div>
      ${statusBar("light")}
      <div class="crush-top">
        <button class="crush-close" data-target="connect" type="button" aria-label="Close">${svgIcon("close")}</button>
      </div>
      <div class="crush-bottom">
        <h1>It's a Crush!</h1>
        <p>${card.name} just followed you — get those sparks flying ✨</p>
        <button class="crush-cta" data-target="conversation" type="button">Say something nice</button>
      </div>
      <div class="home-indicator light"></div>
    </div>
  `;
}

function storyScreenV2() {
  const user = currentStoryUser();
  const followed = followedUserIds.has(selectedStoryUserId);
  // Match name/age/bg to the actual tapped card so they don't drift to "LunaQQ"
  const cardUser = users.find((u) => u.id === selectedStoryUserId)
    || followerUsers.find((u) => u.id === selectedStoryUserId)
    || connectDeck.find((u) => u.id === selectedStoryUserId);
  const bg = (cardUser && (cardUser.image || (cardUser.photos && cardUser.photos[0])))
    || user.image
    || ASSETS.liveFlow.storyBg;
  const displayName = (cardUser && (cardUser.cardName || cardUser.name)) || (user.profileName || user.storyName || "").split(",")[0].trim();
  const displayAge = (cardUser && (cardUser.cardAge || cardUser.age)) || user.age || "";
  const fullName = displayAge ? `${displayName}, ${displayAge}` : displayName;
  const bgVideo = (cardUser && cardUser.videoUrl) || (user && user.videoUrl) || "assets/video/girl.mp4";
  const pills = (user.interests || []).slice(0, 5).map((label) => `<span>${interestEmojiLabel(label)}</span>`).join("");
  const languages = (user.languages || ["English", "Українська мова", "Français"]).map((l) => `<span>${l}</span>`).join("");
  return `
    <div class="screen story-screen story-screen-v2" style="--story-photo:url('${bg}')" data-story-swipe>
      ${liveBackdrop({ photo: bg, videoUrl: bgVideo, className: "story-backdrop" })}
      <div class="story-v2-shade"></div>
      ${statusBar("light")}
      <div class="story-v2-progress"><span><i></i></span></div>
      <div class="story-v2-top">
        <button class="story-v2-close" data-target="${storyReturnScreen}" type="button" aria-label="Close">${svgIcon("close")}</button>
        <span class="story-v2-top-spacer"></span>
        <div class="story-v2-top-right">
          ${followed ? "" : `<button class="story-v2-follow" data-follow-user="${selectedStoryUserId}" type="button">Follow</button>`}
          <button class="story-v2-more" data-overlay="more-options" type="button" aria-label="More">${svgIcon("more")}</button>
        </div>
      </div>
      <div class="story-v2-info">
        <button class="story-v2-name" data-user-profile="${selectedStoryUserId}" data-profile-variant="v2" type="button">
          <h2>${fullName} ${svgIcon("verified")}</h2>
        </button>
        <p class="story-v2-meta">
          <span><i class="country-flag"></i>${user.country}</span>
          <b><i class="gender-mark"></i>${user.gender}</b>
        </p>
        <p class="story-v2-bio">${user.bio} <button class="story-v2-bio-more" type="button">more</button></p>
        <button class="story-v2-translate" type="button">See translation</button>
        <div class="story-v2-pills">${pills}</div>
        <div class="story-v2-languages">
          <small>Languages</small>
          <div>${languages}</div>
        </div>
      </div>
      <div class="story-v2-cta-wrap">
        <button class="story-v2-cta" data-live-chat="${selectedStoryUserId}" type="button">
          <img src="${ASSETS.icons.cardChat}" alt=""><span>Chat</span>
        </button>
      </div>
      <div class="home-indicator light"></div>
    </div>
  `;
}

function interestEmojiLabel(label) {
  const map = { Movies: "🎬 Movies", Camping: "🏕 Camping", Soccer: "⚽ Soccer", Cycling: "🚴 Cycling", Coffee: "☕ Coffee", Karaoke: "🎤 Karaoke", Meditation: "🧘 Meditation", Photography: "📸 Photography", Cooking: "🍳 Cooking", Dancing: "💃 Dancing", Fashion: "👗 Fashion" };
  return map[label] || label;
}

function otherUserProfileScreenV2() {
  const user = currentStoryUser();
  const followed = followedUserIds.has(selectedStoryUserId);
  const photo = ASSETS.liveFlow.profileV2Photo;
  const backdrop = ASSETS.liveFlow.profileV2Bg;
  const pills = (user.interests || []).slice(0, 5).map((label) => `<span>${interestEmojiLabel(label)}</span>`).join("");
  const languages = (user.languages || ["English", "Українська мова", "Français"]).map((l) => `<span>${l}</span>`).join("");
  const storyThumbsRow = [ASSETS.avatars.luna, ASSETS.avatars.maya, ASSETS.avatars.aria, ASSETS.avatars.nika, ASSETS.avatars.sofia, ASSETS.avatars.elena]
    .map((src) => `<span class="profile-v2-story-cell"><img src="${src}" alt=""></span>`).join("");
  return `
    <div class="screen profile-v2-screen" style="--profile-photo:url('${photo}'); --profile-bg:url('${backdrop}')">
      <div class="profile-v2-backdrop"></div>
      <div class="profile-v2-photo"></div>
      <div class="profile-v2-shade-top"></div>
      <div class="profile-v2-shade-bottom"></div>
      ${statusBar("light")}
      <div class="profile-v2-top">
        <button class="profile-v2-back" data-target="${otherProfileReturnScreen}" type="button" aria-label="Back">${svgIcon("back")}</button>
        <span class="profile-v2-top-spacer"></span>
        <div class="profile-v2-top-right">
          ${followed ? "" : `<button class="profile-v2-follow" data-follow-user="${selectedStoryUserId}" type="button">Follow</button>`}
          <button class="profile-v2-more" data-overlay="more-options" type="button" aria-label="More">${svgIcon("more")}</button>
        </div>
      </div>
      <div class="profile-v2-progress">
        ${Array.from({ length: 8 }, (_, i) => `<i class="${i === 0 ? "is-active" : ""}"></i>`).join("")}
      </div>
      <div class="profile-v2-info">
        <h2>${user.profileName || user.storyName} ${svgIcon("verified")}</h2>
        <p class="profile-v2-meta">
          <span><i class="country-flag"></i>${user.country}</span>
          <b><i class="gender-mark"></i>${user.gender}</b>
        </p>
        <p class="profile-v2-bio">${user.bio} <button type="button">more</button></p>
        <button class="profile-v2-translate" type="button">See translation</button>
        <div class="profile-v2-pills">${pills}</div>
        <div class="profile-v2-languages">
          <small>Languages</small>
          <div>${languages}</div>
        </div>
      </div>
      <div class="profile-v2-stories">${storyThumbsRow}</div>
      <div class="profile-v2-cta-wrap">
        <button class="profile-v2-cta" data-profile-chat type="button">
          <img src="${ASSETS.icons.cardChat}" alt=""><span>Chat</span>
        </button>
      </div>
      <div class="home-indicator light"></div>
    </div>
  `;
}

function moreOptionsOverlay() {
  const isFollowed = followedUserIds.has(selectedStoryUserId);
  return `
    <div class="phone-overlay more-options-overlay">
      <button class="overlay-scrim more-options-scrim" data-close-overlay type="button" aria-label="Close"></button>
      <section class="more-options-sheet" role="dialog" aria-label="More options">
        <div class="more-options-card">
          <p class="more-options-title">More options</p>
          <div class="more-options-divider"></div>
          <button class="more-options-row" data-more-action="copy-id" type="button">Copy User ID</button>
          <div class="more-options-divider"></div>
          <button class="more-options-row" data-more-action="block-report" type="button">Block &amp; Report</button>
          ${isFollowed ? `
            <div class="more-options-divider"></div>
            <button class="more-options-row danger" data-more-action="unfollow" type="button">Unfollow</button>
          ` : ""}
        </div>
        <button class="more-options-cancel" data-close-overlay type="button">Cancel</button>
      </section>
    </div>
  `;
}

function unfollowConfirmOverlay() {
  return `
    <div class="phone-overlay unfollow-confirm-overlay">
      <div class="ob-alert-backdrop"></div>
      <div class="ob-alert" role="alertdialog">
        <p class="ob-alert-title">Are you sure?</p>
        <p class="ob-alert-desc">This user will be removed from your followers.</p>
        <div class="ob-alert-actions">
          <button data-close-overlay type="button" class="ob-alert-cancel">No</button>
          <button data-unfollow-confirm type="button" class="ob-alert-disagree">Unfollow</button>
        </div>
      </div>
    </div>
  `;
}

function openMoreOptionsOverlay() {
  const phone = document.getElementById("phone");
  if (phone.querySelector(".more-options-overlay")) return;
  phone.insertAdjacentHTML("beforeend", moreOptionsOverlay());
}

function openUnfollowConfirm() {
  const phone = document.getElementById("phone");
  if (phone.querySelector(".unfollow-confirm-overlay")) return;
  phone.insertAdjacentHTML("beforeend", unfollowConfirmOverlay());
}

function openChatPopup(kind) {
  // kind: "call-rules" | "call-disabled" | "media-disabled" | "gift-required"
  const phone = document.getElementById("phone");
  if (phone.querySelector(".chat-popup-overlay")) return;

  // Level-up popups (call-disabled, media-disabled) share the same 2-avatar
  // checklist layout. The other kinds use the simple title + body card.
  if (kind === "call-disabled" || kind === "media-disabled") {
    const action = kind === "call-disabled" ? "start a call" : "send media";
    const meSrc = ASSETS.avatars.username;
    const cardUser = users.find((u) => u.id === selectedStoryUserId)
      || followerUsers.find((u) => u.id === selectedStoryUserId)
      || connectDeck.find((u) => u.id === selectedStoryUserId);
    const theirSrc = (cardUser && (cardUser.image || (cardUser.photos && cardUser.photos[0])))
      || ASSETS.liveFlow.profileV2Photo;
    // Step 1: "Follow each other" — CHECKED if the user has tapped Follow on
    // this profile (one-way is enough — we just want to reflect their action).
    // Messages + Gift remain gray since the prototype doesn't track real chat
    // history / sent gifts.
    const followed = followedUserIds.has(selectedStoryUserId);
    // Always render a checkmark inside the circle — color is controlled by
    // CSS (.is-done = brand-purple bg + white tick; otherwise gray bg + gray tick)
    const checkSvg = `<svg class="level-up-check-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
    phone.insertAdjacentHTML("beforeend", `
      <div class="phone-overlay chat-popup-overlay level-up-overlay">
        <button class="overlay-scrim chat-popup-scrim" data-close-overlay type="button" aria-label="Dismiss"></button>
        <section class="chat-popup-card level-up-card" role="alertdialog">
          <div class="level-up-avatars">
            <span class="level-up-avatar level-up-avatar-me"><img src="${meSrc}" alt=""></span>
            <span class="level-up-avatar level-up-avatar-them"><img src="${theirSrc}" alt=""></span>
          </div>
          <h3>Level up your connection</h3>
          <p>To ${action}, you need to raise your friends level first.</p>
          <ul class="level-up-list">
            <li class="${followed ? "is-done" : ""}"><span class="level-up-check">${checkSvg}</span><span>Follow each other</span></li>
            <li><span class="level-up-check">${checkSvg}</span><span>Exchange at least one message each</span></li>
            <li><span class="level-up-check">${checkSvg}</span><span>Send or receive one Welcome Gift</span></li>
          </ul>
          <button class="chat-popup-accept level-up-cta" data-close-overlay type="button">Got it</button>
        </section>
      </div>
    `);
    return;
  }

  const data = {
    "call-rules": {
      icon: "📞",
      title: "Stick to the rules",
      body: "Please be polite and follow our community rules during the call. Inappropriate behavior may lead to a ban.",
      accept: "I understand",
      cancel: "No, thanks",
    },
    "gift-required": {
      icon: "🎁",
      title: "Send a gift to start the call",
      body: "Combat calls need a gift to grab attention. Send a gift and enter the call.",
      accept: "Send a gift",
      cancel: "No, thanks",
    },
  }[kind];
  if (!data) return;
  phone.insertAdjacentHTML("beforeend", `
    <div class="phone-overlay chat-popup-overlay">
      <button class="overlay-scrim chat-popup-scrim" data-close-overlay type="button" aria-label="Dismiss"></button>
      <section class="chat-popup-card" role="alertdialog">
        <div class="chat-popup-icon">${data.icon}</div>
        <h3>${data.title}</h3>
        <p>${data.body}</p>
        <button class="chat-popup-accept" data-chat-popup-accept type="button">${data.accept}</button>
        ${data.cancel ? `<button class="chat-popup-cancel" data-close-overlay type="button">${data.cancel}</button>` : ""}
      </section>
    </div>
  `);
}

function exploreFiltersOverlay() {
  return `
    <div class="phone-overlay explore-filters-overlay">
      <button class="overlay-scrim" data-close-overlay type="button" aria-label="Close filters"></button>
      <section class="explore-filters-sheet" aria-label="Filters">
        <div class="filters-sheet-handle"></div>
        <header class="filters-sheet-head">
          <strong>Filters</strong>
          <button class="filters-sheet-reset" data-close-overlay type="button">Reset</button>
        </header>
        <div class="filters-sheet-scroll">
          <section class="filters-block">
            <h3>Gender</h3>
            <div class="filters-row">
              <button class="filter-chip is-selected" type="button">All</button>
              <button class="filter-chip" type="button">Female</button>
              <button class="filter-chip" type="button">Male</button>
            </div>
          </section>
          <section class="filters-block">
            <h3>Age</h3>
            <div class="filters-row">
              <button class="filter-chip is-selected" type="button">18-25</button>
              <button class="filter-chip" type="button">26-35</button>
              <button class="filter-chip" type="button">36-45</button>
              <button class="filter-chip" type="button">46+</button>
            </div>
          </section>
          <section class="filters-block">
            <h3>Country</h3>
            <div class="filters-row">
              <button class="filter-chip is-selected" type="button">🇦🇷 Argentina</button>
              <button class="filter-chip" type="button">🇧🇷 Brazil</button>
              <button class="filter-chip" type="button">🇺🇸 USA</button>
              <button class="filter-chip" type="button">🇪🇸 Spain</button>
              <button class="filter-chip" type="button">🇫🇷 France</button>
              <button class="filter-chip" type="button">🇩🇪 Germany</button>
            </div>
          </section>
          <section class="filters-block">
            <h3>Interests</h3>
            <div class="filters-row">
              <button class="filter-chip" type="button">🎬 Movies</button>
              <button class="filter-chip is-selected" type="button">🏕 Camping</button>
              <button class="filter-chip" type="button">⚽ Soccer</button>
              <button class="filter-chip" type="button">📸 Photography</button>
              <button class="filter-chip" type="button">🎤 Karaoke</button>
              <button class="filter-chip" type="button">☕ Coffee</button>
              <button class="filter-chip" type="button">🍳 Cooking</button>
              <button class="filter-chip" type="button">💃 Dancing</button>
            </div>
          </section>
          <section class="filters-block">
            <h3>Languages</h3>
            <div class="filters-row">
              <button class="filter-chip is-selected" type="button">English</button>
              <button class="filter-chip" type="button">Español</button>
              <button class="filter-chip" type="button">Français</button>
              <button class="filter-chip" type="button">Português</button>
              <button class="filter-chip" type="button">Deutsch</button>
            </div>
          </section>
          <section class="filters-block">
            <h3>Status</h3>
            <div class="filters-row">
              <button class="filter-chip is-selected" type="button"><i class="filter-chip-dot"></i>Online now</button>
              <button class="filter-chip" type="button">Available</button>
            </div>
          </section>
        </div>
        <div class="filters-sheet-foot">
          <button class="ob-primary" data-close-overlay type="button">Apply filters</button>
        </div>
      </section>
    </div>
  `;
}

function openExploreFiltersOverlay() {
  const phone = document.getElementById("phone");
  if (phone.querySelector(".explore-filters-overlay")) return;
  phone.insertAdjacentHTML("beforeend", exploreFiltersOverlay());
}

function supportChatScreen() {
  const team = {
    title: "TopLive Team",
    body: [
      "It's awesome to see you on TopLive.",
      "We wish you to find true love and new friends using our video chat! We ask all users to behave properly. Otherwise, it may cause a permanent block.",
      "Sincerely, Support Team.",
    ],
    date: "Oct 02, 2025",
    time: "00:13",
  };
  const assistant = {
    title: "TopLive Assistant",
    body: [
      "Greetings! Messages that are received here are auto-generated reminders and tips to help you get the most out of TopLive.",
      "Need help? Tap Contact us below and our human team will get back to you within 24h.",
    ],
    date: "Oct 02, 2025",
    time: "00:22",
  };
  const data = currentSupportChat === "assistant" ? assistant : team;
  return `
    <div class="screen white-screen support-chat-screen">
      ${statusBar()}
      <div class="support-chat-top">
        <button class="support-chat-back" data-target="chats" type="button" aria-label="Back">${svgIcon("back")}</button>
        <span class="support-chat-avatar-wrap">
          <img class="support-chat-avatar-img" src="${currentSupportChat === "team" ? "assets/onboarding/toplive-logo.png" : "assets/icons/system-assistant.png"}" alt="">
          <i class="support-chat-online"></i>
        </span>
        <strong class="support-chat-title">${data.title}</strong>
      </div>
      <div class="support-chat-body">
        <div class="support-chat-date">${data.date}</div>
        <div class="support-chat-bubble">
          ${data.body.map((p) => `<p>${p}</p>`).join("")}
          <small class="support-chat-time">${data.time}</small>
        </div>
      </div>
      <div class="support-chat-foot">
        <button class="support-chat-cta" type="button">Contact us</button>
      </div>
    </div>
  `;
}

function chatEmptyScreen() {
  // Try to pull display info from the actual card the user came from so that
  // name + age + photo match what was tapped (Live/Explore/Connect/Story cards).
  const cardUser = users.find((u) => u.id === selectedStoryUserId)
    || followerUsers.find((u) => u.id === selectedStoryUserId)
    || connectDeck.find((u) => u.id === selectedStoryUserId);
  const profile = currentStoryUser();
  const name = (cardUser && (cardUser.cardName || cardUser.name))
    || (profile && (profile.profileName || profile.storyName || profile.displayName) || "Abigail").split(",")[0].trim();
  const age = (cardUser && (cardUser.cardAge || cardUser.age))
    || profile.age
    || 26;
  const photo = (cardUser && (cardUser.image || (cardUser.photos && cardUser.photos[0])))
    || profile.image
    || ASSETS.liveFlow.profileV2Photo;
  const iFollow = followedUserIds.has(selectedStoryUserId);
  const theyFollow = mutualFollowerIds.has(selectedStoryUserId);
  const isMutual = iFollow && theyFollow;
  // 3 states: not-followed (Follow / Not now), waiting (I followed, they didn't),
  // mutual (full chat unlocked)
  const callDisabled = !isMutual || callLevelUpPendingIds.has(selectedStoryUserId);
  return `
    <div class="screen white-screen chat-empty-screen ${isMutual ? "is-unlocked" : ""}">
      ${statusBar()}
      <div class="chat-empty-top">
        <button class="chat-empty-back" data-target="${chatEmptyReturnScreen}" type="button" aria-label="Back">${svgIcon("back")}</button>
        <button class="chat-empty-user" data-user-profile="${selectedStoryUserId}" data-profile-variant="v2" type="button">
          <span class="chat-empty-avatar"><img src="${photo}" alt=""><i class="chat-empty-online"></i></span>
          <strong>${name}, ${age}</strong>
        </button>
        <div class="chat-empty-actions">
          <button class="chat-empty-icon chat-empty-icon-call ${callDisabled ? "is-disabled" : ""}" ${callDisabled ? 'data-chat-call-disabled' : 'data-chat-call-active'} type="button" aria-label="Video call">${svgIcon("videoFilled")}</button>
          <button class="chat-empty-icon chat-empty-icon-more" data-overlay="more-options" type="button" aria-label="More">${svgIcon("more")}</button>
        </div>
      </div>
      <div class="chat-empty-center">
        <div class="chat-empty-portrait"><img src="${photo}" alt=""></div>
        <h2>Add some personal magic</h2>
        <p>Make some interactions to start conversation</p>
      </div>
      <div class="chat-empty-foot">
        ${isMutual
          ? chatEmptyInputBar(callDisabled)
          : iFollow
            ? `<p class="chat-empty-foot-text">You followed <strong>${name}</strong>. You can chat once she follows you back.</p>`
            : `
              <p class="chat-empty-foot-text">You can start conversation only after following each other</p>
              <div class="chat-empty-foot-actions">
                <button class="chat-empty-follow" data-chat-empty-follow="${selectedStoryUserId}" type="button">Follow</button>
                <button class="chat-empty-not-now" data-target="${chatEmptyReturnScreen}" type="button">Not now</button>
              </div>
            `
        }
      </div>
    </div>
  `;
}

function chatEmptyInputBar() {
  // Mutual-follow unlocked state: input + media + send/gift buttons
  const hasText = (conversationText || "").trim().length > 0;
  return `
    <form class="chat-empty-input-row" data-chat-empty-form>
      <button type="button" class="chat-empty-input-media" data-chat-media aria-label="Attach media">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5"/>
          <circle cx="9" cy="9" r="1.4" fill="currentColor" stroke="none"/>
          <path d="M3.5 17.5l4-4 4 4 4-5 5 5"/>
        </svg>
      </button>
      <span class="chat-empty-input-wrap">
        <input class="chat-empty-input" type="text" placeholder="Type a message..." value="${(conversationText || "").replace(/"/g, "&quot;")}" data-chat-input>
      </span>
      ${hasText
        ? `<button type="button" class="chat-empty-input-send" data-chat-send aria-label="Send">${svgIcon("plus")}</button>`
        : `<button type="button" class="chat-empty-input-gift" data-overlay="giftshop" aria-label="Send gift"><img src="${ASSETS.icons.giftX}" alt=""></button>`
      }
    </form>
  `;
}

const renderers = {
  followings: followingsScreen,
  online: onlineScreen,
  home: homeScreen,
  story: storyScreenV2,
  "user-profile": otherUserProfileScreen,
  profile: profileScreen,
  "edit-profile": editProfileScreen,
  coinshop: coinshopScreen,
  chats: chatsScreen,
  history: historyScreen,
  settings: settingsScreen,
  outgoing: outgoingScreen,
  incoming: incomingScreen,
  conversation: conversationScreen,
  "active-call": activeCallScreen,
  rate: rateConversationScreen,
  live: liveScreen,
  explore: exploreScreen,
  connect: connectScreen,
  crush: crushScreen,
  "user-profile-v2": otherUserProfileScreenV2,
  "chat-empty": chatEmptyScreen,
  "support-chat": supportChatScreen,
  onboarding: onboardingScreen,
};

function renderNav() {
  const nav = document.getElementById("screenNav");
  if (!nav) return;
  if (nav.dataset.ready === "true") {
    updateNavState();
    return;
  }
  nav.innerHTML = screens.map((screen) => `
    <button data-target="${screen.id}" type="button">
      <span>${screen.title}</span>
      <small>${screen.id}</small>
    </button>
  `).join("");
  nav.dataset.ready = "true";
  updateNavState();
}

function updateNavState() {
  const nav = document.getElementById("screenNav");
  if (!nav) return;
  document.querySelectorAll("#screenNav button").forEach((button) => {
    button.classList.toggle("active", button.dataset.target === currentScreen);
  });
}

function routeTo(screenId, options = {}) {
  if (!renderers[screenId]) return;
  const phone = document.getElementById("phone");
  if (screenId === currentScreen && phone.childElementCount > 0) {
    if (screenId === "home" && matchFlowState !== "idle") resetMatchFlow();
    if (screenId === "outgoing" && !outgoingCallTimer) startOutgoingCallTimer();
    return;
  }
  clearOutgoingCallTimer();
  // Stop the 59s countdown when leaving outgoing/incoming
  if (screenId !== "outgoing" && screenId !== "incoming") clearCallTimer();
  // Stop story auto-advance when leaving the story screen
  if (screenId !== "story") clearStoryAutoAdvance();
  if (screenId !== "home" || currentScreen !== "home") {
    clearMatchFlowTimers();
    matchFlowState = "idle";
  }
  if (options.syncHash !== false && window.location.hash.slice(1) !== screenId) {
    window.history.replaceState(null, "", `#${screenId}`);
  }
  const previousScreen = currentScreen;
  currentScreen = screenId;
  const meta = screens.find((screen) => screen.id === screenId);
  const screenTitle = document.getElementById("screenTitle");
  const screenNote = document.getElementById("screenNote");
  if (screenTitle && meta) screenTitle.textContent = meta.title;
  if (screenNote && meta) screenNote.textContent = meta.note;
  phone.innerHTML = renderers[screenId]();
  setupDirectoryChrome();
  if (screenId === "story") setupStorySwipe();
  if (screenId === "connect") {
    if (previousScreen !== "connect") connectCardPhotoIndex = 0;
    setupConnectSwipe();
    // Replay the swipe-cards onboarding every time the user enters Connect
    // from a different screen (Explore segment, Profile back, deep link, etc.).
    // Internal card-to-card swipes don't go through routeTo() so they don't replay it.
    if (previousScreen !== "connect") connectOnboardingShown = false;
    if (!connectOnboardingShown) {
      clearConnectOnboardingTimers();
      playConnectOnboarding();
    }
  } else {
    clearConnectOnboardingTimers();
  }
  if (screenId === "outgoing") startOutgoingCallTimer();
  updateNavState();
  updateScenarioSwitch();
}

function openCoinshopOverlay() {
  if (currentScreen === "coinshop") return;
  const phone = document.getElementById("phone");
  if (phone.querySelector(".coinshop-overlay")) return;
  phone.insertAdjacentHTML("beforeend", coinshopOverlay());
}

function openGiftShopOverlay() {
  const phone = document.getElementById("phone");
  if (phone.querySelector(".giftshop-overlay")) return;
  phone.insertAdjacentHTML("beforeend", giftShopOverlay());
}

function openMatchFilterOverlay() {
  const phone = document.getElementById("phone");
  if (phone.querySelector(".match-filter-overlay")) return;
  phone.insertAdjacentHTML("beforeend", matchFilterOverlay());
}

function openMediaPickerOverlay() {
  const phone = document.getElementById("phone");
  if (phone.querySelector(".media-picker-overlay")) return;
  phone.insertAdjacentHTML("beforeend", mediaPickerOverlay());
}

function openChatActionsOverlay(view = "menu") {
  const phone = document.getElementById("phone");
  const existing = phone.querySelector(".chat-actions-overlay");
  if (existing) {
    existing.outerHTML = chatActionsOverlay(view);
    return;
  }
  phone.insertAdjacentHTML("beforeend", chatActionsOverlay(view));
}

function renderConversation() {
  if (currentScreen !== "conversation") return;
  document.getElementById("phone").innerHTML = conversationScreen();
}

// Instagram-style story navigation:
//  - tap on the RIGHT half of the screen → next story
//  - tap on the LEFT half  → previous story
//  - transition uses a 2-face 3D cube (preserve-3d + perspective)
let storyAutoAdvanceTimer = null;
function clearStoryAutoAdvance() {
  if (storyAutoAdvanceTimer) {
    window.clearTimeout(storyAutoAdvanceTimer);
    storyAutoAdvanceTimer = null;
  }
}
function setupStorySwipe() {
  const story = document.querySelector("#phone [data-story-swipe]");
  if (!story) return;
  let downX = 0;
  let downY = 0;
  let downAt = 0;
  let pointerId = null;
  let busy = false;

  const cycleStory = (direction) => {
    if (busy) return;
    const ids = users.map((u) => u.id);
    const i = ids.indexOf(selectedStoryUserId);
    if (i < 0) return;
    const nextIdx = direction === "next" ? (i + 1) % ids.length : (i - 1 + ids.length) % ids.length;
    const nextId = ids[nextIdx];
    runCubeTransition(direction, nextId);
  };

  const runCubeTransition = (direction, nextId) => {
    busy = true;
    const phone = document.getElementById("phone");
    // Pre-render the next story's HTML so we can mount it as a cube face
    const prevSelected = selectedStoryUserId;
    selectedStoryUserId = nextId;
    const nextHtml = storyScreenV2();
    // Wrap the current screen + next screen as cube faces inside a perspective host
    const PHONE_W = 393;
    const half = PHONE_W / 2;
    const host = document.createElement("div");
    host.className = "story-cube-host";
    host.style.cssText = `position:absolute; inset:0; perspective:1400px; perspective-origin:50% 50%; z-index:5;`;
    const cube = document.createElement("div");
    cube.className = "story-cube";
    cube.style.cssText = `position:absolute; inset:0; transform-style:preserve-3d; transition:transform 0.42s cubic-bezier(0.22, 0.7, 0.3, 1); transform:translateZ(-${half}px);`;
    // Face A = current story (its DOM is already on the page; we'll clone it)
    const currentClone = story.cloneNode(true);
    currentClone.style.cssText += `position:absolute; inset:0; transform:rotateY(0deg) translateZ(${half}px); backface-visibility:hidden;`;
    cube.appendChild(currentClone);
    // Face B = next story (mount fresh)
    const nextWrap = document.createElement("div");
    nextWrap.style.cssText = `position:absolute; inset:0; backface-visibility:hidden; transform:rotateY(${direction === "next" ? 90 : -90}deg) translateZ(${half}px);`;
    nextWrap.innerHTML = nextHtml;
    cube.appendChild(nextWrap);
    host.appendChild(cube);
    // Hide the original story (will be replaced after transition completes)
    story.style.visibility = "hidden";
    phone.appendChild(host);
    // Force reflow, then rotate the cube to bring the new face forward
    cube.getBoundingClientRect();
    cube.style.transform = `translateZ(-${half}px) rotateY(${direction === "next" ? -90 : 90}deg)`;
    // After transition: replace phone content with the freshly-rendered next story
    window.setTimeout(() => {
      phone.innerHTML = storyScreenV2();
      setupStorySwipe();
      busy = false;
    }, 460);
  };

  story.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button, a, [data-user-profile]")) return;
    downX = event.clientX;
    downY = event.clientY;
    downAt = Date.now();
    pointerId = event.pointerId;
    story.setPointerCapture?.(pointerId);
  });

  story.addEventListener("pointerup", (event) => {
    if (event.pointerId !== pointerId) return;
    pointerId = null;
    const dx = event.clientX - downX;
    const dy = event.clientY - downY;
    const dt = Date.now() - downAt;
    if (Math.abs(dx) > 10 || Math.abs(dy) > 10 || dt > 600) return;
    if (event.target.closest("button, a, [data-user-profile]")) return;
    const rect = story.getBoundingClientRect();
    const relX = event.clientX - rect.left;
    const direction = relX < rect.width / 2 ? "prev" : "next";
    cycleStory(direction);
  });

  story.addEventListener("pointercancel", () => { pointerId = null; });

  // Auto-advance to the next story when the progress bar finishes (~8s).
  // Tap navigation cancels this and starts a fresh 8s for the new story.
  clearStoryAutoAdvance();
  storyAutoAdvanceTimer = window.setTimeout(() => {
    if (document.querySelector("#phone [data-story-swipe]")) cycleStory("next");
  }, 8000);
}

function setupConnectSwipe() {
  const card = document.querySelector("#phone .connect-card[data-connect-card]");
  if (!card) return;
  let startX = 0;
  let startY = 0;
  let dx = 0;
  let dy = 0;
  let dragging = false;
  let pointerId = null;
  const THRESHOLD = 80;
  const TRIGGER = 40; // when the X / + indicator starts showing

  const finish = (direction) => {
    card.style.transition = "transform 0.24s ease, opacity 0.24s ease";
    card.removeAttribute("data-drag");
    card.style.removeProperty("--drag-progress");
    if (direction === "right") {
      card.style.transform = "translateX(120%) rotate(8deg)";
      card.style.opacity = "0";
      window.setTimeout(() => {
        connectCardIndex = connectCardIndex + 1;
        connectCardPhotoIndex = 0;
        routeTo("crush");
      }, 220);
    } else if (direction === "left") {
      card.style.transform = "translateX(-120%) rotate(-8deg)";
      card.style.opacity = "0";
      window.setTimeout(() => {
        connectCardIndex = connectCardIndex + 1;
        connectCardPhotoIndex = 0;
        const phone = document.getElementById("phone");
        phone.innerHTML = connectScreen();
        setupConnectSwipe();
      }, 220);
    } else {
      card.style.transform = "";
      card.style.opacity = "";
    }
  };

  const cyclePhoto = () => {
    const total = connectDeck.length;
    const i = ((connectCardIndex % total) + total) % total;
    const photos = connectDeck[i].photos || [];
    if (!photos.length) return;
    connectCardPhotoIndex = (connectCardPhotoIndex + 1) % photos.length;
    const phone = document.getElementById("phone");
    phone.innerHTML = connectScreen();
    setupConnectSwipe();
  };

  card.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;
    // Don't allow user drag while onboarding is playing
    if (card.classList.contains("is-onboarding-running")) return;
    dragging = true;
    pointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    dx = 0;
    dy = 0;
    card.style.transition = "none";
    card.setPointerCapture?.(pointerId);
  });

  card.addEventListener("pointermove", (event) => {
    if (!dragging || event.pointerId !== pointerId) return;
    dx = event.clientX - startX;
    dy = event.clientY - startY;
    const rotate = dx / 20;
    card.style.transform = `translate(${dx}px, ${dy * 0.3}px) rotate(${rotate}deg)`;
    card.style.opacity = `${Math.max(0.4, 1 - Math.abs(dx) / 400)}`;
    // Indicator visibility
    if (dx > TRIGGER) {
      card.setAttribute("data-drag", "right");
      card.style.setProperty("--drag-progress", Math.min(1, (dx - TRIGGER) / (THRESHOLD - TRIGGER)));
    } else if (dx < -TRIGGER) {
      card.setAttribute("data-drag", "left");
      card.style.setProperty("--drag-progress", Math.min(1, (-dx - TRIGGER) / (THRESHOLD - TRIGGER)));
    } else {
      card.removeAttribute("data-drag");
    }
  });

  const release = (event) => {
    if (!dragging || (event && event.pointerId !== pointerId)) return;
    dragging = false;
    pointerId = null;
    if (dx > THRESHOLD) finish("right");
    else if (dx < -THRESHOLD) finish("left");
    else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
      // Tap (no drag) → cycle through photos
      card.style.transition = "";
      card.style.transform = "";
      card.style.opacity = "";
      cyclePhoto();
    }
    else finish(null);
  };

  card.addEventListener("pointerup", release);
  card.addEventListener("pointercancel", release);
  card.addEventListener("pointerleave", release);
}

function clearConnectOnboardingTimers() {
  connectOnboardingTimers.forEach((t) => window.clearTimeout(t));
  connectOnboardingTimers = [];
}

function playConnectOnboarding() {
  const card = document.querySelector("#phone .connect-card[data-connect-card]");
  const overlay = document.querySelector("#phone [data-connect-overlay]");
  const overlayIcon = document.querySelector("#phone [data-connect-overlay-icon]");
  const overlayLabel = document.querySelector("#phone [data-connect-overlay-label]");
  if (!card || !overlay) return;
  card.classList.add("is-onboarding-running");
  overlay.hidden = false;

  const swipeTo = (direction) => {
    // Mimic a real mid-swipe: shift sideways + rotate, like the user is dragging.
    const tx = direction === "left" ? -90 : 90;
    const rot = direction === "left" ? -15 : 15;
    card.style.transition = "transform 0.45s cubic-bezier(0.22, 0.7, 0.3, 1)";
    card.style.transform = `translateX(${tx}px) rotate(${rot}deg)`;
  };
  const reset = () => {
    card.style.transition = "transform 0.45s cubic-bezier(0.22, 0.7, 0.3, 1)";
    card.style.transform = "translateX(0) rotate(0)";
  };
  const showOverlay = (icon, text) => {
    overlayIcon.innerHTML = icon;
    overlayLabel.textContent = text;
    overlay.classList.add("is-visible");
  };
  const hideOverlay = () => overlay.classList.remove("is-visible");

  const at = (delay, fn) => {
    const t = window.setTimeout(fn, delay);
    connectOnboardingTimers.push(t);
  };

  // 0ms: hold default
  // 600ms: tilt left + show "Swipe left to pass"
  // 1900ms: hide overlay + reset card
  // 2300ms: tilt right + show "Swipe right to follow"
  // 3600ms: hide overlay + reset card
  // 4000ms: onboarding complete
  at(600, () => {
    swipeTo("left");
    showOverlay(svgIcon("close"), "Swipe left to pass");
  });
  at(1900, () => {
    hideOverlay();
    reset();
  });
  at(2300, () => {
    swipeTo("right");
    showOverlay(svgIcon("plus"), "Swipe right to follow");
  });
  at(3600, () => {
    hideOverlay();
    reset();
  });
  at(4000, () => {
    overlay.hidden = true;
    card.classList.remove("is-onboarding-running");
    card.style.transition = "";
    card.style.transform = "";
    connectOnboardingShown = true;
  });
}

function setupDirectoryChrome() {
  const screen = document.querySelector("#phone .directory-screen[data-hide-chrome]");
  const scroller = screen?.querySelector(".user-scroll");
  if (!screen || !scroller) return;

  let lastScrollTop = scroller.scrollTop;
  let isCollapsed = false;
  let ticking = false;

  const setCollapsed = (next) => {
    if (isCollapsed === next) return;
    isCollapsed = next;
    screen.classList.toggle("chrome-collapsed", next);
  };

  scroller.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const scrollTop = scroller.scrollTop;
      const delta = scrollTop - lastScrollTop;

      if (scrollTop <= 6) {
        setCollapsed(false);
      } else if (delta > 1 && scrollTop > 18) {
        setCollapsed(true);
      } else if (delta < -8) {
        setCollapsed(false);
      }

      lastScrollTop = Math.max(0, scrollTop);
      ticking = false;
    });
  }, { passive: true });
}

function closeOverlay(overlay = document.querySelector(".phone-overlay")) {
  if (!overlay) return;
  overlay.classList.add("closing");
  window.setTimeout(() => overlay.remove(), 180);
}

function clearMatchFlowTimers() {
  matchFlowTimers.forEach((timer) => window.clearTimeout(timer));
  matchFlowTimers = [];
}

function clearOutgoingCallTimer() {
  if (!outgoingCallTimer) return;
  window.clearTimeout(outgoingCallTimer);
  outgoingCallTimer = null;
}

function startOutgoingCallTimer() {
  clearOutgoingCallTimer();
  outgoingCallTimer = window.setTimeout(() => {
    outgoingCallTimer = null;
    if (document.querySelector("#phone .outgoing-call")) routeTo("active-call");
  }, 5000);
}

function renderMatchFlowState(state) {
  matchFlowState = state;
  if (currentScreen !== "home") return;
  const phone = document.getElementById("phone");
  phone.innerHTML = homeScreen();
}

function queueMatchFlowState(state, delay) {
  const timer = window.setTimeout(() => {
    matchFlowTimers = matchFlowTimers.filter((item) => item !== timer);
    renderMatchFlowState(state);
  }, delay);
  matchFlowTimers.push(timer);
}

function startMatchFlow() {
  clearMatchFlowTimers();
  renderMatchFlowState("searching");
  queueMatchFlowState("found", 1600);
}

function resetMatchFlow() {
  clearMatchFlowTimers();
  renderMatchFlowState("idle");
}

function acceptMatchFlow() {
  clearMatchFlowTimers();
  renderMatchFlowState("loading");
  queueMatchFlowState("connecting", 900);
  const timer = window.setTimeout(() => {
    matchFlowTimers = matchFlowTimers.filter((item) => item !== timer);
    matchFlowState = "idle";
    routeTo("active-call");
  }, 1900);
  matchFlowTimers.push(timer);
}

function nextMatchFlow() {
  clearMatchFlowTimers();
  renderMatchFlowState("searching");
  queueMatchFlowState("found", 1100);
}

document.addEventListener("click", (event) => {
  // -------- Scenario switch under the phone canvas --------
  const scenarioBtn = event.target.closest(".scenario-switch-btn[data-scenario]");
  if (scenarioBtn) {
    switchScenario(scenarioBtn.dataset.scenario);
    return;
  }

  // -------- Hidden replay trigger: tap the 9:41 clock area --------
  const sbTime = event.target.closest(".status-bar > span:first-child");
  if (sbTime) {
    resetOnboarding();
    routeTo("onboarding");
    return;
  }

  // -------- Onboarding handlers --------
  if (event.target.closest("[data-ob-back]")) {
    const backMap = {
      "idfa": "welcome",
      "name": "idfa",
      "age": "name",
      "gender": "age",
      "avatar": "gender",
      "avatar-done": "avatar",
      "gesture": "avatar",
      "interests": "gesture",
      "languages": "interests",
      "yoti": "languages",
    };
    const prev = backMap[onboardingStep] || "welcome";
    if (prev === "welcome") {
      onboardingShowTermsSheet = false;
      onboardingShowTermsCancelModal = false;
    }
    setOnboardingStep(prev, { clearKeyboard: true });
    return;
  }
  const signin = event.target.closest("[data-ob-signin]");
  if (signin) {
    onboardingSigninProvider = signin.dataset.obSignin;
    onboardingShowTermsSheet = true;
    setOnboardingStep("welcome");
    return;
  }
  const termsBtn = event.target.closest("[data-ob-terms]");
  if (termsBtn) {
    const choice = termsBtn.dataset.obTerms;
    if (choice === "agree") {
      onboardingShowTermsSheet = false;
      setOnboardingStep(onboardingSigninProvider === "apple" ? "apple-loading" : "google-loading");
      window.setTimeout(() => setOnboardingStep("idfa"), 1100);
    } else {
      onboardingShowTermsCancelModal = true;
      setOnboardingStep("welcome");
    }
    return;
  }
  const termsCancel = event.target.closest("[data-ob-terms-cancel]");
  if (termsCancel) {
    const choice = termsCancel.dataset.obTermsCancel;
    onboardingShowTermsCancelModal = false;
    if (choice === "disagree") {
      onboardingShowTermsSheet = false;
    }
    setOnboardingStep("welcome");
    return;
  }
  const obAction = event.target.closest("[data-ob-action]");
  if (obAction) {
    const action = obAction.dataset.obAction;
    if (action === "idfa-continue") {
      onboardingShowIdfaPrompt = true;
      setOnboardingStep("idfa");
    } else if (action === "name-continue") {
      nextOnboardingFromName();
    } else if (action === "age-save" || action === "age-continue") {
      setOnboardingStep("gender");
    } else if (action === "gender-continue") {
      setOnboardingStep("avatar");
    } else if (action === "avatar-continue") {
      setOnboardingStep("avatar-done");
    } else if (action === "avatar-done") {
      setOnboardingStep("gesture");
    } else if (action === "avatar-skip") {
      onboardingAvatarDataUrl = null;
      setOnboardingStep("gesture");
    } else if (action === "gesture-verify" || action === "gesture-skip") {
      setOnboardingStep("interests");
    } else if (action === "interests-save" || action === "interests-skip") {
      setOnboardingStep("languages");
    } else if (action === "languages-save" || action === "languages-skip") {
      setOnboardingStep("yoti");
    } else if (action === "yoti-agree") {
      setOnboardingStep("yoti-loading");
      window.setTimeout(() => completeOnboarding(), 1800);
    } else if (action === "yoti-close") {
      setOnboardingStep("yoti-loading");
      window.setTimeout(() => completeOnboarding(), 1100);
    }
    return;
  }
  const idfaPick = event.target.closest("[data-ob-idfa]");
  if (idfaPick) {
    onboardingShowIdfaPrompt = false;
    setOnboardingStep("name");
    return;
  }
  const obGender = event.target.closest("[data-ob-gender]");
  if (obGender) {
    onboardingSelectedGender = obGender.dataset.obGender;
    setOnboardingStep("gender");
    return;
  }
  const obInterest = event.target.closest("[data-ob-interest]");
  if (obInterest) {
    const id = obInterest.dataset.obInterest;
    if (onboardingInterests.has(id)) onboardingInterests.delete(id);
    else if (onboardingInterests.size < 5) onboardingInterests.add(id);
    setOnboardingStep("interests");
    return;
  }
  const obLanguage = event.target.closest("[data-ob-language]");
  if (obLanguage) {
    const lang = obLanguage.dataset.obLanguage;
    if (onboardingLanguages.has(lang)) onboardingLanguages.delete(lang);
    else if (onboardingLanguages.size < 5) onboardingLanguages.add(lang);
    setOnboardingStep("languages");
    return;
  }
  const obWheel = event.target.closest("[data-ob-wheel]");
  if (obWheel) {
    const key = obWheel.dataset.obWheel;
    const value = Number(obWheel.dataset.value);
    if (key === "day") onboardingAge.day = value;
    else if (key === "month") onboardingAge.month = value;
    else if (key === "year") onboardingAge.year = value;
    setOnboardingStep("age");
    return;
  }
  const obNameInput = event.target.closest("[data-ob-name-input]");
  if (obNameInput) {
    onboardingShowKeyboard = true;
    setOnboardingStep("name");
    return;
  }
  const obKey = event.target.closest("[data-ob-key]");
  if (obKey) {
    onboardingNameValue += obKey.dataset.obKey;
    setOnboardingStep("name");
    return;
  }
  if (event.target.closest("[data-ob-key-bs]")) {
    onboardingNameValue = onboardingNameValue.slice(0, -1);
    setOnboardingStep("name");
    return;
  }
  // Tap-dismiss keyboard when tapping empty area on name screen
  if (onboardingStep === "name" && onboardingShowKeyboard) {
    const stopDismiss = event.target.closest("[data-ob-stop-dismiss]");
    const onInput = event.target.closest("[data-ob-name-input]");
    const tapZone = event.target.closest("[data-ob-tap-dismiss]");
    if (tapZone && !stopDismiss && !onInput) {
      onboardingShowKeyboard = false;
      setOnboardingStep("name");
      return;
    }
  }
  if (event.target.closest("[data-ob-completion-dismiss]")) {
    onboardingShowVerificationToast = false;
    const overlay = document.querySelector(".ob-completion-overlay");
    if (overlay) overlay.remove();
    return;
  }

  const matchStart = event.target.closest("[data-match-start]");
  if (matchStart) {
    startMatchFlow();
    return;
  }
  const matchReset = event.target.closest("[data-match-reset]");
  if (matchReset) {
    resetMatchFlow();
    return;
  }
  const matchAccept = event.target.closest("[data-match-accept]");
  if (matchAccept) {
    acceptMatchFlow();
    return;
  }
  const matchNext = event.target.closest("[data-match-next]");
  if (matchNext) {
    nextMatchFlow();
    return;
  }
  const followTab = event.target.closest("[data-follow-tab]");
  if (followTab) {
    currentFollowTab = followTab.dataset.followTab;
    const phone = document.getElementById("phone");
    phone.innerHTML = followingsScreen();
    setupDirectoryChrome();
    return;
  }
  const chatTab = event.target.closest("[data-chat-tab]");
  if (chatTab) {
    currentChatTab = chatTab.dataset.chatTab;
    const phone = document.getElementById("phone");
    phone.innerHTML = chatsScreen();
    return;
  }
  const historyTab = event.target.closest("[data-history-tab]");
  if (historyTab) {
    currentHistoryTab = historyTab.dataset.historyTab;
    const phone = document.getElementById("phone");
    phone.innerHTML = historyScreen();
    return;
  }
  const matchFilter = event.target.closest("[data-match-filter]");
  if (matchFilter) {
    currentMatchFilter = matchFilter.dataset.matchFilter;
    const phone = document.getElementById("phone");
    phone.innerHTML = homeScreen();
    return;
  }
  const giftCategory = event.target.closest("[data-gift-category]");
  if (giftCategory) {
    currentGiftCategory = giftCategory.dataset.giftCategory;
    const openGiftShop = document.querySelector(".giftshop-overlay");
    if (openGiftShop) openGiftShop.outerHTML = giftShopOverlay();
    return;
  }
  const chatFollowToggle = event.target.closest("[data-chat-follow-toggle]");
  if (chatFollowToggle) {
    if (chatFollowToggle.dataset.chatFollowToggle === "follow") {
      followedUserIds.add("maya");
    } else {
      followedUserIds.delete("maya");
    }
    closeOverlay(chatFollowToggle.closest(".phone-overlay"));
    return;
  }
  const chatCopy = event.target.closest("[data-chat-copy]");
  if (chatCopy) {
    closeOverlay(chatCopy.closest(".phone-overlay"));
    return;
  }
  const chatReportStart = event.target.closest("[data-chat-report-start]");
  if (chatReportStart) {
    selectedReportReason = "";
    reportShouldBlock = false;
    openChatActionsOverlay("reasons");
    return;
  }
  const callReport = event.target.closest("[data-call-report]");
  if (callReport) {
    selectedReportReason = "";
    reportShouldBlock = false;
    openChatActionsOverlay("reasons");
    return;
  }
  const reportReason = event.target.closest("[data-report-reason]");
  if (reportReason) {
    selectedReportReason = reportReason.dataset.reportReason;
    openChatActionsOverlay("reasons");
    return;
  }
  const reportContinue = event.target.closest("[data-report-continue]");
  if (reportContinue) {
    if (!selectedReportReason) return;
    openChatActionsOverlay("thanks");
    return;
  }
  const reportBlockToggle = event.target.closest("[data-report-block-toggle]");
  if (reportBlockToggle) {
    reportShouldBlock = !reportShouldBlock;
    openChatActionsOverlay("thanks");
    return;
  }
  const reportDone = event.target.closest("[data-report-done]");
  if (reportDone) {
    const shouldCloseCall = reportShouldBlock && Boolean(document.querySelector("#phone .active-call"));
    if (reportShouldBlock) {
      conversationBlocked = true;
    }
    const overlay = reportDone.closest(".phone-overlay");
    closeOverlay(overlay);
    if (shouldCloseCall) {
      routeTo("home");
      return;
    }
    renderConversation();
    return;
  }
  const chatBlock = event.target.closest("[data-chat-block]");
  if (chatBlock) {
    conversationBlocked = true;
    closeOverlay(chatBlock.closest(".phone-overlay"));
    renderConversation();
    return;
  }
  const chatUnblock = event.target.closest("[data-chat-unblock]");
  if (chatUnblock) {
    conversationBlocked = false;
    closeOverlay(chatUnblock.closest(".phone-overlay"));
    renderConversation();
    return;
  }
  const chatDelete = event.target.closest("[data-chat-delete]");
  if (chatDelete) {
    closeOverlay(chatDelete.closest(".phone-overlay"));
    routeTo("chats");
    return;
  }
  const closeTarget = event.target.closest("[data-close-overlay]");
  if (closeTarget) {
    closeOverlay(closeTarget.closest(".phone-overlay"));
    return;
  }
  const overlay = event.target.closest("[data-overlay]");
  if (overlay?.dataset.overlay === "coinshop") {
    openCoinshopOverlay();
    return;
  }
  if (overlay?.dataset.overlay === "giftshop") {
    openGiftShopOverlay();
    return;
  }
  if (overlay?.dataset.overlay === "match-filter") {
    openMatchFilterOverlay();
    return;
  }
  if (overlay?.dataset.overlay === "media-picker") {
    openMediaPickerOverlay();
    return;
  }
  if (overlay?.dataset.overlay === "chat-actions") {
    openChatActionsOverlay("menu");
    return;
  }
  if (overlay?.dataset.overlay === "explore-filters") {
    openExploreFiltersOverlay();
    return;
  }
  if (overlay?.dataset.overlay === "more-options") {
    openMoreOptionsOverlay();
    return;
  }
  const moreAction = event.target.closest("[data-more-action]");
  if (moreAction) {
    const action = moreAction.dataset.moreAction;
    const sheet = moreAction.closest(".phone-overlay");
    if (action === "unfollow") {
      closeOverlay(sheet);
      window.setTimeout(openUnfollowConfirm, 180);
    } else {
      // copy-id, block-report — just close the sheet for the prototype
      closeOverlay(sheet);
    }
    return;
  }
  const unfollowConfirm = event.target.closest("[data-unfollow-confirm]");
  if (unfollowConfirm) {
    followedUserIds.delete(selectedStoryUserId);
    const alertEl = unfollowConfirm.closest(".phone-overlay");
    closeOverlay(alertEl);
    // Re-render current screen so Follow button comes back / chat foot resets
    const phone = document.getElementById("phone");
    if (currentScreen === "user-profile-v2") phone.innerHTML = otherUserProfileScreenV2();
    else if (currentScreen === "chat-empty") phone.innerHTML = chatEmptyScreen();
    else if (currentScreen === "story") phone.innerHTML = storyScreenV2();
    else if (currentScreen === "explore") phone.innerHTML = exploreScreen();
    else if (currentScreen === "live") phone.innerHTML = liveScreen();
    return;
  }
  const ownProfile = event.target.closest("[data-own-profile]");
  if (ownProfile) {
    profileReturnScreen = currentScreen;
    routeTo("profile");
    return;
  }
  const userProfile = event.target.closest("[data-user-profile]");
  if (userProfile) {
    selectedStoryUserId = userProfile.dataset.userProfile;
    otherProfileReturnScreen = currentScreen;
    const variant = userProfile.dataset.profileVariant;
    routeTo(variant === "v2" ? "user-profile-v2" : "user-profile");
    return;
  }
  const profileChat = event.target.closest("[data-profile-chat]");
  if (profileChat) {
    chatEmptyReturnScreen = currentScreen;
    routeTo("chat-empty");
    return;
  }
  const chatEmptyFollow = event.target.closest("[data-chat-empty-follow]");
  if (chatEmptyFollow) {
    followedUserIds.add(chatEmptyFollow.dataset.chatEmptyFollow);
    const phone = document.getElementById("phone");
    phone.innerHTML = chatEmptyScreen();
    return;
  }
  const chatCallDisabled = event.target.closest("[data-chat-call-disabled]");
  if (chatCallDisabled) {
    openChatPopup("call-disabled");
    return;
  }
  const chatCallActive = event.target.closest("[data-chat-call-active]");
  if (chatCallActive) {
    // Both flows now go straight to the outgoing screen. Combat will pop the
    // "Send a gift first" sheet automatically after 1 second.
    // Track call-return separately so chat-empty's back arrow keeps its
    // original "where I came from" target (Live/Explore/Story/etc).
    callReturnScreen = currentScreen;
    routeTo("outgoing");
    return;
  }
  const chatMedia = event.target.closest("[data-chat-media]");
  if (chatMedia) {
    const isMutual = followedUserIds.has(selectedStoryUserId) && mutualFollowerIds.has(selectedStoryUserId);
    if (!isMutual) openChatPopup("media-disabled");
    else openMediaPickerOverlay();
    return;
  }
  const chatPopupAccept = event.target.closest("[data-chat-popup-accept]");
  if (chatPopupAccept) {
    const popup = chatPopupAccept.closest(".phone-overlay");
    closeOverlay(popup);
    routeTo("outgoing");
    return;
  }
  // Combat scenario: gift-required bottom sheet actions
  if (event.target.closest("[data-gift-required-open]")) {
    openGiftRequiredSheet();
    return;
  }
  if (event.target.closest("[data-gift-required-cancel]")) {
    const overlay = document.querySelector(".gift-required-overlay");
    closeOverlay(overlay);
    // Return to chat-empty (or wherever the call was initiated from)
    window.setTimeout(() => {
      routeTo(chatEmptyReturnScreen || "chat-empty");
    }, 180);
    return;
  }
  if (event.target.closest("[data-gift-required-send]")) {
    const overlay = document.querySelector(".gift-required-overlay");
    if (hasEnoughCoinsForCombat()) {
      // Enough coins — send gift and enter the call
      closeOverlay(overlay);
      routeTo("active-call");
    } else {
      // Not enough coins — open CoinShop as a back-able modal ON TOP of the
      // gift sheet. The gift sheet stays beneath; user taps Back, lands on the
      // sheet again, and the next Send-gift attempt succeeds (user "bought a pack").
      combatCoinsRefilled.add(selectedStoryUserId);
      openCoinshopModal();
    }
    return;
  }
  if (event.target.closest("[data-coinshop-modal-back]")) {
    const modal = document.querySelector(".coinshop-modal-overlay");
    closeOverlay(modal);
    return;
  }
  const chatSend = event.target.closest("[data-chat-send]");
  if (chatSend) {
    conversationText = "";
    const phone = document.getElementById("phone");
    phone.innerHTML = chatEmptyScreen();
    return;
  }
  const followUser = event.target.closest("[data-follow-user]");
  if (followUser) {
    const button = followUser;
    const userId = button.dataset.followUser;
    button.classList.add("is-hiding");
    window.setTimeout(() => {
      followedUserIds.add(userId);
      const phone = document.getElementById("phone");
      // Re-render whichever screen is active; v1/v2 profiles and Explore all key off followedUserIds.
      if (currentScreen === "user-profile-v2") phone.innerHTML = otherUserProfileScreenV2();
      else if (currentScreen === "story") phone.innerHTML = storyScreenV2();
      else if (currentScreen === "explore") phone.innerHTML = exploreScreen();
      else if (currentScreen === "live") phone.innerHTML = liveScreen();
      else phone.innerHTML = otherUserProfileScreen();
    }, 280);
    return;
  }
  const liveChat = event.target.closest("[data-live-chat]");
  if (liveChat) {
    selectedStoryUserId = liveChat.dataset.liveChat;
    chatEmptyReturnScreen = currentScreen;
    routeTo("chat-empty");
    return;
  }
  const supportChat = event.target.closest("[data-support-chat]");
  if (supportChat) {
    currentSupportChat = supportChat.dataset.supportChat;
    routeTo("support-chat");
    return;
  }
  const storyCard = event.target.closest("[data-story-user]");
  if (storyCard
      && !event.target.closest(".user-actions button")
      && !event.target.closest(".live-card-actions button")
      && !event.target.closest(".explore-card-actions button")
      && !event.target.closest(".live-card-name")
      && !event.target.closest(".explore-card-name")) {
    selectedStoryUserId = storyCard.dataset.storyUser;
    storyReturnScreen = (
      currentScreen === "online" ? "online"
      : currentScreen === "live" ? "live"
      : currentScreen === "explore" ? "explore"
      : "followings"
    );
    routeTo("story");
    return;
  }
  const exploreTab = event.target.closest("[data-explore-tab]");
  if (exploreTab) {
    const next = exploreTab.dataset.exploreTab;
    // Re-trigger onboarding every time user opens Connect via the Explore segment.
    if (next === "connect" && currentExploreTab !== "connect") {
      connectOnboardingShown = false;
    }
    currentExploreTab = next;
    routeTo(currentExploreTab === "connect" ? "connect" : "explore");
    return;
  }
  // Connect swipe is now drag-based (see setupConnectSwipe). Buttons removed per Figma.
  const target = event.target.closest("[data-target]");
  if (!target) return;
  routeTo(target.dataset.target);
});

document.addEventListener("input", (event) => {
  const chatInput = event.target.closest("[data-chat-input]");
  if (chatInput) {
    const wasEmpty = !conversationText.trim();
    conversationText = chatInput.value;
    const nowEmpty = !conversationText.trim();
    // Only re-render when toggling between empty and non-empty (to swap gift/send button)
    if (wasEmpty !== nowEmpty) {
      const phone = document.getElementById("phone");
      phone.innerHTML = chatEmptyScreen();
      // Re-focus the input after re-render
      window.requestAnimationFrame(() => {
        const fresh = document.querySelector("[data-chat-input]");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(conversationText.length, conversationText.length);
        }
      });
    }
    return;
  }
  const nameInput = event.target.closest("[data-ob-name-input]");
  if (nameInput) {
    onboardingNameValue = nameInput.value;
    const btn = document.querySelector('[data-ob-action="name-continue"]');
    if (btn) {
      const canContinue = onboardingNameValue.trim().length > 0;
      btn.classList.toggle("is-disabled", !canContinue);
      btn.disabled = !canContinue;
    }
    const sug = document.querySelector(".ob-keyboard-suggest");
    if (sug) sug.textContent = (onboardingNameValue || "Patrick Stul").trim();
    return;
  }
  const langSearch = event.target.closest("[data-ob-lang-search]");
  if (langSearch) {
    onboardingLanguageSearch = langSearch.value;
    // Don't full re-render to preserve focus; rebuild list only.
    const list = document.querySelector(".ob-lang-list");
    if (list) {
      const q = onboardingLanguageSearch.trim().toLowerCase();
      const arr = q ? onboardingLanguagesList.filter((l) => l.toLowerCase().includes(q)) : onboardingLanguagesList;
      const selected = onboardingLanguages.size;
      list.innerHTML = arr.map((lang) => {
        const isSel = onboardingLanguages.has(lang);
        const disabled = !isSel && selected >= 5;
        return `<button class="ob-lang-row ${isSel ? "is-selected" : ""}" data-ob-language="${lang}" type="button" ${disabled ? "disabled" : ""}>
          <span class="ob-lang-radio"></span>
          <span class="ob-lang-name">${lang}</span>
        </button>`;
      }).join("");
    }
    return;
  }
});

document.addEventListener("change", (event) => {
  const file = event.target.closest("[data-ob-avatar-file]");
  if (file && file.files && file.files[0]) {
    const reader = new FileReader();
    onboardingAvatarBusy = true;
    setOnboardingStep("avatar");
    reader.onload = (e) => {
      onboardingAvatarDataUrl = e.target.result;
      onboardingAvatarBusy = false;
      setOnboardingStep("avatar-done");
    };
    reader.readAsDataURL(file.files[0]);
    return;
  }
});

document.addEventListener("focusin", (event) => {
  if (event.target.matches("[data-ob-name-input]")) {
    if (!onboardingShowKeyboard) {
      onboardingShowKeyboard = true;
      setOnboardingStep("name");
    }
  }
});

document.addEventListener("animationend", (event) => {
  if (event.animationName !== "outgoing-auto-route") return;
  if (!document.querySelector("#phone .outgoing-call")) return;
  routeTo("active-call");
});

window.addEventListener("hashchange", () => {
  const hashScreen = window.location.hash.slice(1);
  routeTo(hashScreen || "followings", { syncHash: false });
});

const initialScreen = window.location.hash.slice(1);
if (renderers[initialScreen]) currentScreen = initialScreen;

// First-launch detection: if onboarding has never been completed and the user
// didn't explicitly land on a deep-linked route, start with the onboarding.
const hasInitialHash = Boolean(window.location.hash.slice(1));
let onboarded = false;
try { onboarded = window.localStorage.getItem(ONBOARDING_STORAGE_KEY) === "1"; } catch (_) {}
if (!onboarded && !hasInitialHash) {
  currentScreen = "onboarding";
}

renderNav();
routeTo(currentScreen, { syncHash: false });
if (currentScreen === "outgoing") startOutgoingCallTimer();
