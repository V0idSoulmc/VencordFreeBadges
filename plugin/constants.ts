export const BADGE_ASSETS_BASE = "https://cdn.jsdelivr.net/gh/mezotv/discord-badges@main/assets";

export const BADGE_ASSETS_FALLBACK = "https://raw.githubusercontent.com/mezotv/discord-badges/main/assets";

export const NITRO_TIERS = ["bronze", "silver", "gold", "platinum", "diamond", "emerald", "ruby", "opal"] as const;

export const GIFTING_TIERS = ["patron", "champion", "luminary", "icon", "hero", "legend"] as const;

export const FLAG_BADGE_IDS: Record<string, string> = {
    active_developer: "active_developer",
    bug_hunter_level_1: "bug_hunter_level_1",
    bug_hunter_level_2: "bug_hunter_level_2",
    certified_moderator: "certified_moderator",
    discord_employee: "staff",
    hypesquad: "hypesquad",
    hypesquad_online_house_1: "hypesquad_house_1",
    hypesquad_online_house_2: "hypesquad_house_2",
    hypesquad_online_house_3: "hypesquad_house_3",
    partner: "partner",
    premium_early_supporter: "early_supporter",
    verified_developer: "verified_developer",
};

export const unpatchFns: (() => void)[] = [];

export const DISCORD_ICON_HASHES: Record<string, string> = {
    active_developer: "6bdc42827a38498929a4920da12695d9",
    bug_hunter_level_1: "2717692c7dca7289b35297368a940dd0",
    bug_hunter_level_2: "848f79194d4be5ff5f81505cbd0ce1e6",
    certified_moderator: "fee1624003e2fee35cb398e125dc479b",
    staff: "5e74e9b61934fc1f67c65515d1f7e60d",
    discord_employee: "5e74e9b61934fc1f67c65515d1f7e60d",
    hypesquad: "bf01d1073931f921909045f3a39fd264",
    hypesquad_house_1: "8a88d63823d8a71cd5e390baa45efa02",
    hypesquad_house_2: "011940fd013da3f7fb926e4a1cd2e618",
    hypesquad_house_3: "3aa41de486fa12454c3761e8e223442e",
    partner: "3f9748e53446a137a052f3454e2de41e",
    premium: "2ba85e8026a8614b640c2837bcdfe21b",
    premium_bronze: "2ba85e8026a8614b640c2837bcdfe21b",
    early_supporter: "7060786766c9c840eb3019e725d2b358",
    premium_early_supporter: "7060786766c9c840eb3019e725d2b358",
    verified_developer: "6df5892e0f35b051f8b61eace34f4967",
};

export const HIDDEN_BADGE_STYLE_ID = "vc-vencordfreebadges-tool-hidden-badges";

export const TAB_ANIM_STYLE_ID = "vc-vencordfreebadges-tool-tab-anim-v2";

export const ModalTabs = {
    Username: 0,
    Badges: 1,
    Decorations: 2,
    MemberSince: 3,
    Connections: 4,
    Credits: 5,
} as const;

export const DecorationSubTabs = { Avatar: 0, Banner: 1, Nameplate: 2 } as const;

export const DECORATION_BROWSE_LIMIT = 16;

export const COLLECTIBLE_TYPE_BUNDLE = 1000;

export const SHOP_SEARCH_CACHE_MAX = 12;

export const SHOP_CACHE_VERSION = 3;

export const SHOP_PRODUCT_BATCH_SIZE = 8;

export const SHOP_ENRICH_CONCURRENCY = 2;

export const SHOP_PRELOAD_LIMIT = 6;

export const COLLECTIBLES_SHOP_CDN = "https://cdn.discordapp.com/media/v1/collectibles-shop";

export const COLLECTIBLES_ASSET_CDN = "https://cdn.discordapp.com/assets/collectibles";

export const AVATAR_DECORATION_CDN = "https://cdn.discordapp.com/avatar-decoration-presets";

export const cardStyle = {
    padding: "12px 14px",
    borderRadius: 12,
    background: "transparent",
    border: "none",
    boxShadow: "0 1px 0 rgba(0,0,0,0.18), 0 4px 14px rgba(0,0,0,0.12)",
};

export const connectionRowStyle = {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 12px",
    borderRadius: 12,
    background: "transparent",
    border: "none",
    boxShadow: "0 1px 0 rgba(0,0,0,0.18), 0 4px 14px rgba(0,0,0,0.12)",
};

export const sectionTitleStyle = {
    margin: "0 0 8px",
    color: "var(--header-secondary)",
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: "0.04em",
    textTransform: "uppercase" as const,
};

export const MODAL_BODY_MAX_HEIGHT = "min(72vh, 720px)";

export const BADGE_ALIAS_GROUPS = [ // discord loves duplicate ids for the same badge
    ["quest", "quest_completed"],
    ["staff", "discord_employee"],
    ["premium", "premium_bronze", "premium_subscriber"],
    ["early_supporter", "premium_early_supporter"],
    ["hypesquad_house_1", "hypesquad_online_house_1"],
    ["hypesquad_house_2", "hypesquad_online_house_2"],
    ["hypesquad_house_3", "hypesquad_online_house_3"],
    ["verified_developer", "verified_bot_developer"],
    ["bug_hunter_level_1", "bug_hunter"],
    ["bug_hunter_level_2", "bug_hunter_gold"],
];
