export interface BadgeEntry {
    id: string;
    description: string;
    icon: string;
    link?: string;
}

export interface VencordFreeBadgesCustomConnection {
    id: string;
    type: string;
    name: string;
}

export interface VencordFreeBadgesAvatarDecorationSetting {
    skuId: string;
    asset: string;
    label?: string;
    previewUrl?: string;
}

export interface VencordFreeBadgesProfileEffectSetting {
    skuId: string;
    id?: string;
    title?: string;
    description?: string;
    accessibilityLabel?: string;
    animationType?: number;
    thumbnailPreviewSrc?: string;
    reducedMotionSrc?: string;
    staticFrameSrc?: string;
    effects?: unknown[];
    type?: number;
}

export interface ShopAvatarDeco {
    skuId: string;
    asset: string;
    label: string;
    name: string;
    previewUrl: string;
}

export interface ShopProfileEffect {
    skuId: string;
    name: string;
    previewUrl: string;
    effect: VencordFreeBadgesProfileEffectSetting;
}

export interface VencordFreeBadgesNameplateSetting {
    skuId: string;
    asset: string;
    label?: string;
    palette?: string;
    previewUrl?: string;
}

export interface ShopNameplate {
    skuId: string;
    asset: string;
    label: string;
    name: string;
    previewUrl: string;
    palette?: string;
}

export interface UsernameSwapCtx {
    active: boolean;
    real: string;
    custom: string;
}

export interface VencordFreeBadgesExportData {
    version?: number;
    name?: string;
    customUsername?: string;
    customJoinDate?: string;
    hiddenBadges?: string[];
    addedBadges?: string[];
    connectionOverrides?: Record<string, { name?: string }>;
    hiddenConnections?: string[];
    customConnections?: VencordFreeBadgesCustomConnection[];
    vencordFreeBadgesAvatarDecoration?: VencordFreeBadgesAvatarDecorationSetting | null;
    vencordFreeBadgesProfileEffect?: VencordFreeBadgesProfileEffectSetting | null;
    vencordFreeBadgesNameplate?: VencordFreeBadgesNameplateSetting | null;
    hiddenAvatarDecoration?: boolean;
    hiddenProfileEffect?: boolean;
    hiddenNameplate?: boolean;
}
